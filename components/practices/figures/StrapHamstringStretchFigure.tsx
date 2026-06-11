import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on back, straight leg up; leg group rotates ~12deg further toward the head.
export function StrapHamstringStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .shs-leg { animation: shs-raise 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .shs-leg { animation-play-state: running; }
        @keyframes shs-raise { from { transform: rotate(0deg); } to { transform: rotate(-12deg); } }
        .shs-target { animation: shs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .shs-target { animation-play-state: running; }
        @keyframes shs-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="154" x2="186" y2="154" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso lying flat */}
      <line x1="54" y1="148" x2="136" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head */}
      <circle cx="148" cy="141" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* bottom leg flat on floor (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="54" y1="148" x2="14" y2="154" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* raised leg group pivots at hip */}
      <g className="shs-leg" style={{ transformOrigin: '54px 148px' }}>
        {/* straight leg up */}
        <line x1="54" y1="148" x2="46" y2="100" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* strap over foot (equipment) */}
        <line x1="46" y1="100" x2="90" y2="90" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        <line x1="90" y1="90" x2="110" y2="110" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        {/* hamstring glow rides the raised-leg group — back of thigh */}
        <g className="shs-target">
          <ellipse cx="50" cy="124" rx="7" ry="16" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
      {/* arms holding strap ends */}
      <line x1="90" y1="148" x2="110" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </FigureFrame>
  )
}
