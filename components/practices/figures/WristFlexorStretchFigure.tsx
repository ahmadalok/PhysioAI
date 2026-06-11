import { FigureFrame, type FigureProps } from './FigureFrame'

// Arm out straight; opposite hand bends wrist up (palm-forward) — hand group rotates ~40deg up around wrist.
export function WristFlexorStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wfs-hand { animation: wfs-bend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wfs-hand { animation-play-state: running; }
        @keyframes wfs-bend { from { transform: rotate(0deg); } to { transform: rotate(-40deg); } }
      `}</style>
      {/* torso */}
      <line x1="80" y1="130" x2="80" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs */}
      <line x1="80" y1="172" x2="66" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="80" y1="172" x2="94" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head */}
      <line x1="80" y1="126" x2="80" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="80" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* shoulders */}
      <line x1="56" y1="134" x2="104" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm reaching out straight to the right */}
      <line x1="104" y1="134" x2="152" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* hand group bends up at wrist (wrist at x=152) */}
      <g className="wfs-hand" style={{ transformOrigin: '152px 134px' }}>
        <line x1="152" y1="134" x2="168" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* right arm reaching to assist/press hand back */}
      <line x1="56" y1="134" x2="62" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="62" y1="158" x2="148" y2="132" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
    </FigureFrame>
  )
}
