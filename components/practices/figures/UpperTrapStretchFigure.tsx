import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing front view: head group tilts sideways ~20deg around neck base; opposite arm reaches down.
export function UpperTrapStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .uts-head { animation: uts-tilt 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .uts-head { animation-play-state: running; }
        @keyframes uts-tilt { from { transform: rotate(0deg); } to { transform: rotate(20deg); } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs */}
      <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm (reaches down, anchored) */}
      <line x1="78" y1="134" x2="70" y2="170" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* right arm (raised to head) */}
      <line x1="122" y1="134" x2="112" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* shoulders */}
      <line x1="78" y1="134" x2="122" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head group tilts around neck base */}
      <g className="uts-head" style={{ transformOrigin: '100px 116px' }}>
        <circle cx="100" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      </g>
    </FigureFrame>
  )
}
