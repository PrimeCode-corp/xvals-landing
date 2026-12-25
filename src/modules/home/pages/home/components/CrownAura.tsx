const LIGHTS = [
  [13, 31, 8],
  [27, 13, 5],
  [73, 16, 7],
  [88, 36, 9],
  [19, 64, 6],
  [80, 69, 7],
  [35, 83, 8],
  [64, 87, 5],
  [8, 52, 4],
  [93, 56, 4],
  [43, 73, 4],
  [57, 8, 4],
] as const

export function CrownAura() {
  return (
    <div className="crown-atmosphere" aria-hidden="true">
      <div className="crown-halo crown-halo-gold" />
      <div className="crown-halo crown-halo-rose" />
      <div className="crown-light-wave" />
      <div className="crown-light-wave" />
      <svg className="crown-flourishes" viewBox="0 0 720 440" fill="none">
        <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path
            className="crown-flourish"
            pathLength="1"
            d="M112 143C62 179 66 263 121 292C157 311 183 294 168 275C157 262 137 275 151 290C177 319 223 337 294 348"
          />
          <path
            className="crown-flourish"
            pathLength="1"
            d="M608 143C658 179 654 263 599 292C563 311 537 294 552 275C563 262 583 275 569 290C543 319 497 337 426 348"
          />
          <path
            className="crown-flourish"
            pathLength="1"
            d="M98 218Q71 202 78 184Q103 191 98 218ZM112 253Q83 250 82 230Q108 229 112 253ZM622 218Q649 202 642 184Q617 191 622 218ZM608 253Q637 250 638 230Q612 229 608 253Z"
          />
          <path
            className="crown-flourish"
            pathLength="1"
            d="M321 353H341M379 353H399M360 342L366 353L360 364L354 353Z"
          />
        </g>
      </svg>
      {LIGHTS.map(([x, y, size], index) => (
        <span
          className={`crown-light${index % 3 === 0 ? ' crown-light-star' : ''}`}
          key={`${x}-${y}`}
          data-light-x={x}
          data-light-y={y}
          style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
        />
      ))}
    </div>
  )
}
