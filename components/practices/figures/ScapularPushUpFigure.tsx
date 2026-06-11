import { FigureFrame, type FigureProps } from './FigureFrame'

// Plank side view: torso group dips slightly (small translateY) between shoulder blades while arms stay straight.
export function ScapularPushUpFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .spu-torso { animation: spu-dip 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .spu-torso { animation-play-state: running; }
        @keyframes spu-dip { from { transform: translateY(0); } to { transform: translateY(10px); } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="158" x2="186" y2="158" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* arms stay fixed */}
      <line x1="48" y1="130" x2="48" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="152" y1="116" x2="152" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* torso + head dips */}
      <g className="spu-torso" style={{ transformOrigin: '100px 130px' }}>
        {/* torso line */}
        <line x1="48" y1="130" x2="152" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* head + neck */}
        <line x1="152" y1="116" x2="162" y2="108" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="168" cy="100" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* legs */}
        <line x1="48" y1="130" x2="28" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
