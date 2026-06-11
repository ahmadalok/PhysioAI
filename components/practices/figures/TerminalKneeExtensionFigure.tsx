import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing, band around back of bent knee anchored to wall; knee group straightens ~15deg against band.
export function TerminalKneeExtensionFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .tke-knee { animation: tke-extend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tke-knee { animation-play-state: running; }
        @keyframes tke-extend { from { transform: rotate(0deg); } to { transform: rotate(15deg); } }
      `}</style>
      {/* wall line */}
      <line x1="170" y1="30" x2="170" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso */}
      <line x1="100" y1="128" x2="100" y2="82" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head */}
      <line x1="100" y1="82" x2="100" y2="73" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="64" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* supporting leg straight (fixed) */}
      <line x1="108" y1="128" x2="108" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* thigh of working leg (fixed) */}
      <line x1="92" y1="128" x2="92" y2="150" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* band from knee to wall (equipment) */}
      <line x1="92" y1="150" x2="170" y2="145" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      {/* shin/knee group rotates around knee joint */}
      <g className="tke-knee" style={{ transformOrigin: '92px 150px' }}>
        <line x1="92" y1="150" x2="92" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
