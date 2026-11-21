import SpeakButton from './SpeakButton';

// Renders one lesson illustration (see src/data/visuals.js for the data shapes).

// "parl|e" → parl<mark>e</mark>; "|me| lève" → <mark>me</mark> lève
function Highlighted({ text }) {
  return String(text)
    .split('|')
    .map((segment, index) =>
      index % 2 === 1 ? <mark key={index}>{segment}</mark> : <span key={index}>{segment}</span>
    );
}

function Cards({ items }) {
  return (
    <div className="visual-cards">
      {items.map((item) => (
        <div className="visual-card" key={item.fr}>
          <span className="visual-emoji" aria-hidden="true">
            {item.emoji}
          </span>
          <strong lang="fr">{item.fr}</strong>
          {item.ta && <small>{item.ta}</small>}
          <SpeakButton text={item.fr.replace(/\s—.*$/, '')} />
        </div>
      ))}
    </div>
  );
}

function Table({ headers, rows }) {
  return (
    <div className="visual-table-wrap">
      <table className="visual-table">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th scope="row" key={cellIndex}>
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex} lang="fr">
                    <Highlighted text={cell} />
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Formula({ parts, example }) {
  return (
    <>
      <div className="visual-formula">
        {parts.map((part, index) =>
          part.op ? (
            <span className="formula-op" key={index} aria-hidden="true">
              {part.text}
            </span>
          ) : (
            <span className="formula-part" key={index}>
              <strong lang="fr">{part.text}</strong>
              {part.ta && <small>{part.ta}</small>}
            </span>
          )
        )}
      </div>
      {example && (
        <p className="visual-example">
          <SpeakButton text={example.fr} />
          <span lang="fr">{example.fr}</span> — {example.ta}
        </p>
      )}
    </>
  );
}

function Timeline({ points }) {
  const width = 640;
  const lineY = 70;
  const toX = (at) => 30 + (at / 100) * (width - 60);

  return (
    <svg className="visual-timeline" viewBox={`0 0 ${width} 150`} role="img" aria-label="காலக்கோடு">
      <defs>
        <marker id="tl-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" className="tl-arrowhead" />
        </marker>
      </defs>
      <line x1="20" y1={lineY} x2={width - 15} y2={lineY} className="tl-axis" markerEnd="url(#tl-arrow)" />
      <text x="20" y="140" className="tl-caption">← கடந்த காலம்</text>
      <text x={width - 20} y="140" className="tl-caption" textAnchor="end">எதிர்காலம் →</text>

      {points.map((point, index) => {
        const x = toX(point.at);
        const above = index % 2 === 0;
        const labelY = above ? 22 : 108;
        return (
          <g key={index}>
            {point.span && (
              <rect
                x={toX(point.span[0])}
                y={lineY - 8}
                width={toX(point.span[1]) - toX(point.span[0])}
                height="16"
                rx="8"
                className="tl-span"
              />
            )}
            <line x1={x} y1={above ? 32 : lineY} x2={x} y2={above ? lineY : 92} className="tl-tick" />
            <circle cx={x} cy={lineY} r={point.now ? 8 : 6} className={point.now ? 'tl-now' : 'tl-point'} />
            <text x={x} y={labelY} textAnchor="middle" className="tl-fr" lang="fr">
              {point.fr}
            </text>
            <text x={x} y={labelY + 16} textAnchor="middle" className="tl-ta">
              {point.ta}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Compare({ columns }) {
  return (
    <div className="visual-compare" style={{ '--columns': columns.length }}>
      {columns.map((column) => (
        <div className={`compare-column tone-${column.tone ?? 'blue'}`} key={column.title}>
          <h4>{column.title}</h4>
          <ul>
            {column.items.map((item) => (
              <li key={item.fr}>
                {item.emoji && <span aria-hidden="true">{item.emoji}</span>}
                <span>
                  <strong lang="fr">{item.fr}</strong>
                  {item.ta && <small>{item.ta}</small>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Clock({ h, m }) {
  const hourAngle = ((h % 12) + m / 60) * 30;
  const minuteAngle = m * 6;
  return (
    <svg viewBox="0 0 100 100" className="visual-clock" aria-hidden="true">
      <circle cx="50" cy="50" r="46" className="clock-face" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="8"
          x2="50"
          y2={i % 3 === 0 ? 16 : 13}
          className="clock-tick"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
      <line x1="50" y1="50" x2="50" y2="27" className="clock-hour" transform={`rotate(${hourAngle} 50 50)`} />
      <line x1="50" y1="50" x2="50" y2="15" className="clock-minute" transform={`rotate(${minuteAngle} 50 50)`} />
      <circle cx="50" cy="50" r="3.5" className="clock-center" />
    </svg>
  );
}

function Clocks({ items }) {
  return (
    <div className="visual-cards">
      {items.map((item) => (
        <div className="visual-card" key={item.fr}>
          <Clock h={item.h} m={item.m} />
          <strong lang="fr">Il est {item.fr}</strong>
          <small>{item.ta}</small>
          <SpeakButton text={`Il est ${item.fr}`} />
        </div>
      ))}
    </div>
  );
}

// Ball position relative to a box, per French preposition.
const BALL = {
  sur: { cx: 60, cy: 25, r: 10, front: true },
  sous: { cx: 60, cy: 92, r: 10, front: true },
  dans: { cx: 60, cy: 58, r: 10, front: true, inside: true },
  devant: { cx: 60, cy: 70, r: 13, front: true },
  derriere: { cx: 60, cy: 38, r: 9, front: false },
  cote: { cx: 104, cy: 64, r: 10, front: true }
};

function PositionDiagram({ pos }) {
  const ball = BALL[pos] ?? BALL.sur;
  const ballEl = <circle cx={ball.cx} cy={ball.cy} r={ball.r} className="pos-ball" />;
  return (
    <svg viewBox="0 0 120 105" className="visual-position" aria-hidden="true">
      <line x1="5" y1="103" x2="115" y2="103" className="pos-ground" />
      {!ball.front && ballEl}
      <rect x="35" y="36" width="50" height="40" rx="3" className={`pos-box ${ball.inside ? 'open' : ''}`} />
      {ball.inside && <line x1="35" y1="36" x2="85" y2="36" className="pos-box-rim" />}
      {ball.front && ballEl}
    </svg>
  );
}

function Positions({ items }) {
  return (
    <div className="visual-cards">
      {items.map((item) => (
        <div className="visual-card" key={item.pos}>
          <PositionDiagram pos={item.pos} />
          <strong lang="fr">{item.fr}</strong>
          <small>{item.ta}</small>
          <SpeakButton text={item.fr} />
        </div>
      ))}
    </div>
  );
}

function Letter({ lines }) {
  return (
    <div className="visual-letter">
      {lines.map((line) => (
        <div className="letter-line" key={line.label}>
          <span className="letter-label">{line.label}</span>
          <p lang="fr">{line.fr}</p>
        </div>
      ))}
    </div>
  );
}

const RENDERERS = {
  cards: Cards,
  table: Table,
  formula: Formula,
  timeline: Timeline,
  compare: Compare,
  clocks: Clocks,
  positions: Positions,
  letter: Letter
};

function LessonVisual({ visual }) {
  const Renderer = RENDERERS[visual.type];
  if (!Renderer) return null;

  return (
    <figure className={`lesson-visual visual-${visual.type}-figure`}>
      {visual.title && <figcaption>🖼️ {visual.title}</figcaption>}
      <Renderer {...visual} />
    </figure>
  );
}

export default LessonVisual;
