import { FigureFrame, type FigureProps } from './FigureFrame'

// Kneeling fold, arms extended on floor; torso group settles deeper and returns.
export function ChildsPoseFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .cp-torso { animation: cp-settle 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cp-torso { animation-play-state: running; }
        @keyframes cp-settle { from { transform: translate(0, 0); } to { transform: translate(4px, 6px); } }
        .cp-target { animation: cp-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cp-target { animation-play-state: running; }
        @keyframes cp-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* shins / feet on floor (fixed) */}
      <g opacity={0.45}>
        <line x1="100" y1="162" x2="140" y2="162" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* torso + head + arms group sinks forward */}
      <g className="cp-torso" style={{ transformOrigin: '100px 150px' }}>
        {/* lower-back glow rides the settling torso */}
        <g className="cp-target">
          <ellipse cx="90" cy="148" rx="18" ry="7" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
        {/* torso folded forward */}
        <line x1="100" y1="150" x2="58" y2="138" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="100" y1="150" x2="104" y2="140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="108" cy="132" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* arms extended along the floor */}
        <g opacity={0.45}>
          <line x1="58" y1="138" x2="20" y2="162" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <line x1="58" y1="138" x2="22" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
      {/* hips/knees bent (fixed) */}
      <g opacity={0.45}>
        <line x1="140" y1="162" x2="100" y2="150" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
