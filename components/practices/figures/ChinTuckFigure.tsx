import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view: head and neck; head group glides horizontally backward keeping level.
export function ChinTuckFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ct-head { animation: ct-glide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ct-head { animation-play-state: running; }
        @keyframes ct-glide { from { transform: translateX(0); } to { transform: translateX(-10px); } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="170" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* shoulders */}
      <line x1="74" y1="134" x2="126" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="114" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head group: neck-top + head circle */}
      <g className="ct-head" style={{ transformOrigin: '100px 114px' }}>
        <circle cx="100" cy="103" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      </g>
    </FigureFrame>
  )
}
