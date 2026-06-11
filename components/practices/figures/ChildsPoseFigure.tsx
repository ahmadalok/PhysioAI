import { FigureFrame, type FigureProps } from './FigureFrame'

// Kneeling fold, arms extended on floor; torso group settles deeper and returns.
export function ChildsPoseFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .cp-torso { animation: cp-settle 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cp-torso { animation-play-state: running; }
        @keyframes cp-settle {
          0%   { transform: translate(0px, 0px); }
          55%  { transform: translate(4px, 7px); }
          100% { transform: translate(4px, 6px); }
        }
        .cp-target { animation: cp-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cp-target { animation-play-state: running; }
        @keyframes cp-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .cp-second { animation: cp-shoulders 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cp-second { animation-play-state: running; }
        @keyframes cp-shoulders {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(2px); }
          100% { transform: translateY(2px); }
        }
        .cp-arrow { animation: cp-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .cp-arrow { animation-play-state: running; }
        @keyframes cp-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="80" cy="169" rx="54" ry="4" fill="currentColor" opacity={0.08} />
      {/* shins / feet on floor (fixed) */}
      <g opacity={0.18}>
        <line x1="100" y1="162" x2="140" y2="162" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot lines */}
        <line x1="140" y1="162" x2="148" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* hips/knees bent (fixed) */}
      <g opacity={0.18}>
        <line x1="140" y1="162" x2="100" y2="150" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* shoulders soften subtly as secondary */}
      <g className="cp-second" style={{ transformOrigin: '58px 138px' }}>
        {/* arms extended along the floor — de-emphasise */}
        <g opacity={0.18}>
          <line x1="58" y1="138" x2="20" y2="162" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <line x1="58" y1="138" x2="22" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          {/* hand circles */}
          <circle cx="20" cy="162" r="3" fill="currentColor" opacity={0.3} />
          <circle cx="22" cy="158" r="3" fill="currentColor" opacity={0.3} />
        </g>
      </g>
      {/* torso + head group sinks forward */}
      <g className="cp-torso" style={{ transformOrigin: '100px 150px' }}>
        {/* lower-back glow rides the settling torso */}
        <g className="cp-target">
          <ellipse cx="90" cy="148" rx="22" ry="8" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        {/* torso folded forward — curved path reads better */}
        <path d="M 100,150 C 86,148 72,142 58,138" stroke="currentColor" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.3} />
        {/* neck + head */}
        <line x1="100" y1="150" x2="104" y2="140" stroke="currentColor" strokeWidth={11} strokeLinecap="round" opacity={0.3} />
        <circle cx="108" cy="132" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc arcing down-forward along the fold */}
      <path
        d="M 92 140 A 14 14 0 0 1 76 152"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="cp-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="76,152 70,146 80,144" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
