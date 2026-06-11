import { FigureFrame, type FigureProps } from './FigureFrame'

// Arm out straight; opposite hand bends wrist down — hand group rotates ~40deg down around wrist point.
export function WristExtensorStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wes-hand { animation: wes-bend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wes-hand { animation-play-state: running; }
        @keyframes wes-bend { from { transform: rotate(0deg); } to { transform: rotate(40deg); } }
        .wes-target { animation: wes-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wes-target { animation-play-state: running; }
        @keyframes wes-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* torso */}
      <line x1="80" y1="130" x2="80" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="80" y1="172" x2="66" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="80" y1="172" x2="94" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* neck + head */}
      <line x1="80" y1="126" x2="80" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="80" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* shoulders */}
      <line x1="56" y1="134" x2="104" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm reaching out straight to the right */}
      <line x1="104" y1="134" x2="152" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* top-of-forearm extensor glow — rides on the static forearm (wrist is the moving end) */}
      <g className="wes-target">
        <ellipse cx="128" cy="131" rx="18" ry="6" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* hand group bends down at wrist (wrist at x=152) */}
      <g className="wes-hand" style={{ transformOrigin: '152px 134px' }}>
        <line x1="152" y1="134" x2="168" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* right hand pressing on left hand */}
      <line x1="56" y1="134" x2="64" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="64" y1="110" x2="148" y2="136" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
    </FigureFrame>
  )
}
