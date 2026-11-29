import React from 'react';
import './project-background.css';

function SourceLink({ source, href }) {
  return <a href={href} target="_blank" rel="noreferrer">{source} <span aria-hidden="true">↗</span></a>;
}

export default function ProjectBackground({ background }) {
  const { title, paragraphs, charts, reference, note } = background;

  return (
    <div className="project-background">
      <div className="project-background-story">
        <h3>{title}</h3>
        {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {charts && <BackgroundCharts title="市场与行业数据" charts={charts} />}
      {reference && (
        <p className="project-background-reference">
          {reference.text} <SourceLink source={reference.source} href={reference.href} />
        </p>
      )}
      {note && <p className="project-background-note">{note}</p>}
    </div>
  );
}

export function BackgroundCharts({ title, charts }) {
  return (
    <div className="project-background-charts">
      <h3>{title}</h3>
      <div className="project-chart-grid" style={{ '--chart-count': charts.length }}>
        {charts.map(chart => <BackgroundChart key={chart.title} chart={chart} />)}
      </div>
    </div>
  );
}

function BackgroundChart({ chart }) {
  const { title, unit, max, bars, sources, caption } = chart;
  const chartLabel = [title, ...bars.map(({ label, value, display }) => `${label} ${display ?? value}${unit}`)].join('，');

  return (
    <figure className="project-chart">
      <h4>{title}</h4>
      <div className="project-chart-visual" role="img" aria-label={chartLabel}>
        <div aria-hidden="true">
          <div className="project-chart-unit">单位 · {unit}</div>
          <div className="project-chart-plot">
            {[0, 1, 2, 3, 4].map(step => (
              <div key={step} className="project-chart-tick" style={{ bottom: `${step * 25}%` }}>
                <span>{(step * max / 4).toLocaleString('zh-CN')}</span>
              </div>
            ))}
            <div className="project-chart-bars">
              {bars.map(({ label, value, display }) => (
                <div className="project-chart-column" key={label}>
                  <div className="project-chart-bar" style={{ height: `${value / max * 100}%` }}>
                    <strong>{display ?? value}{unit === '%' ? '%' : ''}</strong>
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption>
        {caption && <span>{caption}</span>}
        {sources.map(source => <SourceLink key={source.href} {...source} />)}
      </figcaption>
    </figure>
  );
}
