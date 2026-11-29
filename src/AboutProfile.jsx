import React, { useEffect, useRef } from 'react';
import './about-profile.css';

const asset = name => '/assets/' + name;

export default function AboutProfile() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cover = section.querySelector('.profile-cover');
    if (window.location.hash === '#about') {
      section.scrollIntoView({ block: 'start', behavior: 'instant' });
    }

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    function setup() {
      observer?.disconnect();
      cover.classList.remove('profile-motion-ready', 'profile-entered');
      if (preference.matches) return;

      cover.classList.add('profile-motion-ready');
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= .16) {
            cover.classList.add('profile-entered');
          } else if (!entry.isIntersecting) {
            cover.classList.remove('profile-entered');
          }
        }
      }, { threshold: [0, .16], rootMargin: '0px 0px -6% 0px' });
      observer.observe(cover);
    }

    setup();
    preference.addEventListener('change', setup);
    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', setup);
      cover.classList.remove('profile-motion-ready', 'profile-entered');
    };
  }, []);

  return (
    <section id="about" className="about section shell profile-editorial profile-reference" aria-labelledby="profile-name" ref={sectionRef}>
      <div className="section-kicker reveal"><span>02 / ABOUT ME</span><span>以好奇心开始，以设计回应。</span></div>
      <div className="profile-cover">
      <span className="profile-graffiti" aria-hidden="true">ABOUT</span><div className="profile-tape" aria-hidden="true"/>
      <div className="profile-cover-copy">
        <span className="profile-stamp"><span lang="en">PROFILE</span> / 人物</span>
        <p className="profile-pretitle"><span lang="en">ZENG CHENYU, IN FULL</span> / 曾辰玉</p>
        <h2 id="profile-name" lang="en">ZENG CHENYU</h2>
        <p className="profile-role">产品艺术设计方向 · 大三在读</p>
        <p className="profile-cover-line">从文化中寻找灵感，<br/>为日常构想新的器物。</p>
        <a className="profile-availability" href="#contact"><i className="status-dot"/> 寻找产品 / 文创设计实习 <span>↗</span></a>
      </div>
      <figure className="profile-life-photo"><img src={asset('chenyu-life.jpg')} alt="曾辰玉的户外生活照" loading="eager" fetchPriority="high"/></figure><span className="profile-cover-folio" aria-hidden="true">CHENYU / 02</span></div>
      <div className="profile-story-grid">
      <article className="profile-story reveal"><p className="eyebrow">THE PERSON BEHIND THE PROJECTS</p><h3>关于我<span>设计，从观察生活开始。</span></h3><p className="profile-body">我叫曾辰玉，就读于四川工商职业技术学院，目前是产品艺术设计方向大三学生。我的课程实践围绕文创产品、生活器物与适老设计展开。近期也将角色表情与盲盒设计推进至 3D 打印实物制作。</p><p className="profile-body">我喜欢观察传统纹样、材料肌理与人的使用习惯，结合 AIGC 探索造型与场景，在比较和调整中形成设计方案。正在寻找产品设计、文创产品设计相关实习机会。</p><section className="profile-award" aria-labelledby="profile-award-title">
        <p className="profile-award-label" lang="en">AWARD &amp; TEAM ROLE</p>
        <div className="profile-award-heading">
          <h4 id="profile-award-title">四川省大学生农业创意大赛</h4>
          <strong>团队三等奖</strong>
        </div>
        <p className="profile-award-role">担任团队队长，主要负责产品功能设计、建模与外观设计。</p>
      </section><div className="profile-topics"><span>文化转译</span><span>生活器物</span><span>AIGC 探索</span></div><div className="profile-contact-links"><a href="mailto:1709135914@qq.com">1709135914@qq.com ↗</a><a href="tel:19960174890">199 6017 4890 ↗</a></div></article>
      <aside className="profile-facts reveal" aria-label="个人资料"><h3>个人档案 <span>AT A GLANCE</span></h3><dl><div><dt>院校</dt><dd>四川工商职业技术学院</dd></div><div><dt>方向</dt><dd>产品艺术设计</dd></div><div><dt>在校时间</dt><dd>2024 — 2027</dd></div><div><dt>专业排名</dt><dd>3 / 54 <small>简历所载</small></dd></div><div><dt>展示项目</dt><dd>04 项 · 含 3D 打印实物</dd></div><div><dt>求职意向</dt><dd>产品设计 / 文创产品设计</dd></div></dl><p>持续观察，持续学习。<span>KEEP CURIOUS. KEEP MAKING.</span></p></aside></div>
      </section>
  );
}
