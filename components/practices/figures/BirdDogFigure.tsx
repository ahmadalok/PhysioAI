import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view all-fours: opposite arm and leg groups rotate from tucked to fully extended.
export function BirdDogFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .bd-arm { animation: bd-arm-ext 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .bd-leg { animation: bd-leg-ext 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bd-arm { animation-play-state: running; }
        .playing .bd-leg { animation-play-state: running; }
        @keyframes bd-arm-ext { from { transform: rotate(0deg); } to { transform: rotate(-40deg); } }
        @keyframes bd-leg-ext { from { transform: rotate(0deg); } to { transform: rotate(40deg); } }
        .bd-target { animation: bd-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bd-target { animation-play-state: running; }
        @keyframes bd-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="158" x2="186" y2="158" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso */}
      <line x1="66" y1="116" x2="134" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* lower back / core glow — anchored to static torso midpoint */}
      <g className="bd-target">
        <ellipse cx="100" cy="116" rx="22" ry="9" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* supporting arm (back) — planted limb, de-emphasise */}
      <g opacity={0.45}>
        <line x1="66" y1="116" x2="66" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* supporting leg (front) — planted limb, de-emphasise */}
      <g opacity={0.45}>
        <line x1="134" y1="116" x2="134" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* neck + head */}
      <line x1="66" y1="116" x2="50" y2="104" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="42" cy="96" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* extending arm (left/front) rotates around shoulder */}
      <g className="bd-arm" style={{ transformOrigin: '66px 116px' }}>
        <line x1="66" y1="116" x2="34" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* extending leg (right/back) rotates around hip */}
      <g className="bd-leg" style={{ transformOrigin: '134px 116px' }}>
        <line x1="134" y1="116" x2="166" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
