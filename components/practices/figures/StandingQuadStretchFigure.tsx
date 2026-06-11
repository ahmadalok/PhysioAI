import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing on one leg; bent-leg group rotates a few degrees further back and returns.
export function StandingQuadStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .sqs-bentleg { animation: sqs-pull 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sqs-bentleg { animation-play-state: running; }
        @keyframes sqs-pull { from { transform: rotate(0deg); } to { transform: rotate(-6deg); } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* standing leg: thigh + shin (fixed) */}
      <line x1="100" y1="128" x2="90" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* torso */}
      <line x1="100" y1="128" x2="100" y2="82" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head */}
      <line x1="100" y1="82" x2="100" y2="73" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="64" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* support arm reaching wall (optional visual) */}
      <line x1="100" y1="100" x2="130" y2="92" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* bent-leg group: thigh goes behind, hand-to-ankle strap (equipment) */}
      <g className="sqs-bentleg" style={{ transformOrigin: '100px 128px' }}>
        {/* thigh behind body */}
        <line x1="100" y1="128" x2="116" y2="152" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* shin curled up */}
        <line x1="116" y1="152" x2="108" y2="124" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* hand-to-ankle (equipment style) */}
        <line x1="108" y1="124" x2="94" y2="108" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" strokeDasharray="4 3" />
      </g>
    </FigureFrame>
  )
}
