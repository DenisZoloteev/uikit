import React, { useState } from 'react';

// Лёгкая карта на SVG — без внешних зависимостей.
// <Map markers={[{ x, y, label }]} onMarkerClick={fn} />

export default function Map({
  width = '100%',
  height = 360,
  markers = [],
  onMarkerClick,
  className = '',
}) {
  const [active, setActive] = useState(null);

  const handleClick = (m) => {
    setActive(m === active ? null : m);
    onMarkerClick?.(m);
  };

  return (
    <div className={['uk-map', className].filter(Boolean).join(' ')} style={{ height }}>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" width={width} height={height}>
        <rect width="100" height="60" fill="#e8f0e4" />
        {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((x) => (
          <line key={'v' + x} x1={x} y1="0" x2={x} y2="60" stroke="#d4e2cf" strokeWidth="0.4" />
        ))}
        {[10, 20, 30, 40, 50].map((y) => (
          <line key={'h' + y} x1="0" y1={y} x2="100" y2={y} stroke="#d4e2cf" strokeWidth="0.4" />
        ))}
        <path
          d="M0,45 C20,38 35,52 55,46 S85,36 100,42"
          fill="none"
          stroke="#a9cfe8"
          strokeWidth="2.4"
        />

        {markers.map((m, i) => (
          <g
            key={m.id ?? i}
            transform={`translate(${m.x} ${m.y})`}
            onClick={() => handleClick(m)}
            style={{ cursor: 'pointer' }}
          >
            <circle r="1.6" fill={m === active ? '#e0533d' : '#2b7a4b'} />
            <circle
              r="3"
              fill="none"
              stroke={m === active ? '#e0533d' : '#2b7a4b'}
              strokeWidth="0.5"
              opacity="0.5"
            />
            {m.label && (
              <text x="2.4" y="0.8" fontSize="2.4" fill="#1f3d2b">
                {m.label}
              </text>
            )}
          </g>
        ))}
      </svg>
      {active?.label && (
        <div className="uk-map__popup">
          {active.label}
          {active.description ? `: ${active.description}` : ''}
        </div>
      )}
    </div>
  );
}
