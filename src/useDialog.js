import {useEffect, useRef} from 'react';

// Older mobile WebViews may render <dialog> without implementing showModal.
export default function useDialog(ref, active, onClose, lockBody = false) {
 const closeRef = useRef(onClose);
 closeRef.current = onClose;
 useEffect(() => {
  if (!active || !ref.current) return;
  const dialog = ref.current;
  const previous = document.activeElement;
  const overflow = document.body.style.overflow;
  let fallback = false;
  try {
   if (typeof dialog.showModal !== 'function') throw new Error('Dialog unavailable');
   if (!dialog.open) dialog.showModal();
  } catch {
   fallback = true;
   dialog.setAttribute('open', '');
   dialog.classList.add('dialog-fallback');
   dialog.setAttribute('role', 'dialog');
   dialog.setAttribute('aria-modal', 'true');
  }
  if (lockBody) document.body.style.overflow = 'hidden';
  dialog.scrollTop = 0;
  function onKey(event) {
   if (!fallback) return;
   if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    closeRef.current();
   }
  }
  dialog.addEventListener('keydown', onKey);
  if (fallback) dialog.querySelector('button')?.focus();
  return () => {
   dialog.removeEventListener('keydown', onKey);
   if (typeof dialog.close === 'function' && dialog.open) dialog.close();
   dialog.removeAttribute('open');
   dialog.classList.remove('dialog-fallback');
   if (lockBody) document.body.style.overflow = overflow;
   if (previous?.isConnected) previous.focus({preventScroll: true});
  };
 }, [ref, active, lockBody]);
}
