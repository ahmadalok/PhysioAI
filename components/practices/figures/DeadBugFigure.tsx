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
        @keyframes db-arm-lower { from { transform: rotate(0deg); } to { transform: rotate(-60deg); } }
        @keyframes db-leg-lower { from { transform: rotate(0deg); } to { transform: rotate(50deg); } }
        .db-target { animation: db-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .db-target { animation-play-state: running; }
        @keyframes db-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso lying flat */}
      <line x1="54" y1="148" x2="138" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* deep core / belly glow — anchored to static torso */}
      <g className="db-target">
        <ellipse cx="96" cy="148" rx="26" ry="10" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* head + neck */}
      <line x1="138" y1="148" x2="148" y2="140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="154" cy="132" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* stationary left arm (up) — non-working this cycle, de-emphasise */}
      <g opacity={0.45}>
        <line x1="124" y1="148" x2="124" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* stationary right leg (bent 90: thigh up, shin horizontal) — non-working this cycle, de-emphasise */}
      <g opacity={0.45}>
        <line x1="76" y1="148" x2="76" y2="120" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="76" y1="120" x2="54" y2="120" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* lowering right arm rotates around right shoulder */}
      <g className="db-arm" style={{ transformOrigin: '96px 148px' }}>
        <line x1="96" y1="148" x2="96" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* lowering left leg rotates around left hip */}
      <g className="db-leg" style={{ transformOrigin: '54px 148px' }}>
        {/* thigh + shin */}
        <line x1="54" y1="148" x2="54" y2="120" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="54" y1="120" x2="32" y2="120" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
