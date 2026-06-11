import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view in a doorway: torso leans forward (translateX), bent arms rest on the door frame.
export function DoorwayPecStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .dps-torso { animation: dps-lean 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dps-torso { animation-play-state: running; }
        @keyframes dps-lean { from { transform: translateX(0); } to { transform: translateX(14px); } }
      `}</style>
      {/* doorway frame (two vertical lines) */}
      <line x1="52" y1="30" x2="52" y2="170" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      <line x1="148" y1="30" x2="148" y2="170" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      {/* figure leaning */}
      <g className="dps-torso" style={{ transformOrigin: '100px 130px' }}>
        {/* torso */}
        <line x1="100" y1="120" x2="100" y2="162" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* legs */}
        <line x1="100" y1="162" x2="86" y2="190" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="162" x2="114" y2="190" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="100" y1="116" x2="100" y2="106" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="95" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* left arm bent, hand on frame */}
        <polyline points="76,124 52,124 52,108" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* right arm bent, hand on frame */}
        <polyline points="124,124 148,124 148,108" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
