import { FigureFrame, type FigureProps } from './FigureFrame'

// Back against wall, hips/knees at 90deg; torso group slides down a few px and holds.
export function WallSitFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wsit-body { animation: wsit-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wsit-body { animation-play-state: running; }
        @keyframes wsit-slide { from { transform: translateY(0); } to { transform: translateY(4px); } }
        .wsit-target { animation: wsit-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wsit-target { animation-play-state: running; }
        @keyframes wsit-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* wall */}
      <line x1="160" y1="30" x2="160" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* shins fixed on floor */}
      <line x1="60" y1="132" x2="60" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="88" y1="132" x2="88" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* feet on floor (fixed) */}
      <line x1="50" y1="172" x2="70" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="78" y1="172" x2="98" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* body group slides down slightly */}
      <g className="wsit-body" style={{ transformOrigin: '100px 132px' }}>
        {/* thighs horizontal */}
        <line x1="60" y1="132" x2="160" y2="132" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* torso upright against wall */}
        <line x1="160" y1="132" x2="160" y2="82" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="160" y1="82" x2="156" y2="73" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="150" cy="65" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* arms resting on thighs */}
        <line x1="152" y1="100" x2="128" y2="120" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="152" y1="100" x2="140" y2="124" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* quad glow — front of both thighs, rides the sliding body group */}
        <g className="wsit-target">
          <ellipse cx="90" cy="132" rx="24" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
          <ellipse cx="130" cy="132" rx="20" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
