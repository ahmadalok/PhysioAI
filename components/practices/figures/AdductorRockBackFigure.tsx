import { FigureFrame, type FigureProps } from './FigureFrame'

// All-fours with one leg out to the side; hips group rocks backward (~12px toward heels) and returns.
export function AdductorRockBackFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .arb-hips { animation: arb-rock 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .arb-hips { animation-play-state: running; }
        @keyframes arb-rock { from { transform: translateX(0); } to { transform: translateX(12px); } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* front arms (fixed on floor) */}
      <line x1="54" y1="130" x2="54" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head (fixed) */}
      <line x1="54" y1="130" x2="38" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="30" cy="108" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* hips + back knee + abducted leg group rocks backward */}
      <g className="arb-hips" style={{ transformOrigin: '100px 130px' }}>
        {/* torso */}
        <line x1="54" y1="130" x2="130" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* back supporting knee on floor */}
        <line x1="130" y1="130" x2="130" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* abducted leg out to the side */}
        <line x1="110" y1="130" x2="110" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="110" y1="172" x2="80" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
