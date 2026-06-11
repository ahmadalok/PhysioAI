import { FigureFrame, type FigureProps } from './FigureFrame'

// All-fours with one leg out to the side; hips group rocks backward (~12px toward heels) and returns.
export function AdductorRockBackFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .arb-hips { animation: arb-rock 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .arb-hips { animation-play-state: running; }
        @keyframes arb-rock { from { transform: translateX(0); } to { transform: translateX(12px); } }
        .arb-target { animation: arb-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .arb-target { animation-play-state: running; }
        @keyframes arb-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* front arms (fixed on floor) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="54" y1="130" x2="54" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* neck + head (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="54" y1="130" x2="38" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="30" cy="108" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      </g>
      {/* hips + back knee + abducted leg group rocks backward */}
      <g className="arb-hips" style={{ transformOrigin: '100px 130px' }}>
        {/* inner thigh glow on the extended/abducted leg */}
        <g className="arb-target">
          <ellipse cx="110" cy="150" rx="8" ry="18" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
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
