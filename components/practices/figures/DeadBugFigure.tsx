import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on back, hips/knees at 90 degrees; one arm and opposite leg lower toward floor and return.
export function DeadBugFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .db-arm { animation: db-arm-lower 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .db-leg { animation: db-leg-lower 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .db-arm { animation-play-state: running; }
        .playing .db-leg { animation-play-state: running; }
        @keyframes db-arm-lower {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-60deg); }
          100% { transform: rotate(-58deg); }
        }
        @keyframes db-leg-lower {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(50deg); }
          100% { transform: rotate(48deg); }
        }
        .db-target { animation: db-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .db-target { animation-play-state: running; }
        @keyframes db-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .db-second { animation: db-breath 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .db-second { animation-play-state: running; }
        @keyframes db-breath {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-2px); }
          100% { transform: translateY(-1px); }
        }
        .db-arrow { animation: db-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .db-arrow { animation-play-state: running; }
        @keyframes db-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="96" cy="163" rx="52" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso lying flat — with breathing rise */}
      <g className="db-second" style={{ transformOrigin: '96px 148px' }}>
        <line x1="54" y1="148" x2="138" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* deep core / belly glow — anchored to static torso */}
      <g className="db-target">
        <ellipse cx="96" cy="148" rx="31" ry="12" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* head + neck */}
      <line x1="138" y1="148" x2="148" y2="140" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <circle cx="154" cy="132" r="9" fill="currentColor" opacity={0.3} />
      {/* stationary left arm (up) — non-working this cycle, de-emphasise */}
      <g opacity={0.18}>
        <line x1="124" y1="148" x2="124" y2="116" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand */}
        <circle cx="124" cy="116" r="3" fill="currentColor" />
      </g>
      {/* stationary right leg (bent 90: thigh up, shin horizontal) — non-working this cycle, de-emphasise */}
      <g opacity={0.18}>
        <line x1="76" y1="148" x2="76" y2="120" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="76" y1="120" x2="54" y2="120" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot */}
        <line x1="54" y1="120" x2="46" y2="118" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* lowering right arm rotates around right shoulder */}
      <g className="db-arm" style={{ transformOrigin: '96px 148px' }}>
        <line x1="96" y1="148" x2="96" y2="116" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand */}
        <circle cx="96" cy="116" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* lowering left leg rotates around left hip */}
      <g className="db-leg" style={{ transformOrigin: '54px 148px' }}>
        {/* thigh + shin */}
        <line x1="54" y1="148" x2="54" y2="120" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="54" y1="120" x2="32" y2="120" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot */}
        <line x1="32" y1="120" x2="24" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* direction arc — arm lowering arc */}
      <path
        d="M 106 118 A 14 12 0 0 1 116 130"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="db-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="116,130 108,126 118,122" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
