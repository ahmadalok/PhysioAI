import { FigureFrame, type FigureProps } from './FigureFrame'

// All-fours with one leg out to the side; hips group rocks backward (~12px toward heels) and returns.
export function AdductorRockBackFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .arb-hips { animation: arb-rock 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .arb-hips { animation-play-state: running; }
        @keyframes arb-rock {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(13px); }
          100% { transform: translateX(12px); }
        }
        .arb-target { animation: arb-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .arb-target { animation-play-state: running; }
        @keyframes arb-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .arb-second { animation: arb-head 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .arb-second { animation-play-state: running; }
        @keyframes arb-head {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(2px); }
          100% { transform: translateX(2px); }
        }
        .arb-arrow { animation: arb-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .arb-arrow { animation-play-state: running; }
        @keyframes arb-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="173" rx="56" ry="4" fill="currentColor" opacity={0.08} />
      {/* front arms (fixed on floor) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="54" y1="130" x2="54" y2="172" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="54" cy="172" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* neck + head — follows hips 2px as secondary */}
      <g className="arb-second" style={{ transformOrigin: '54px 130px' }}>
        <g opacity={0.18}>
          <line x1="54" y1="130" x2="38" y2="116" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <circle cx="30" cy="108" r="9" fill="currentColor" opacity={0.3} />
        </g>
      </g>
      {/* hips + back knee + abducted leg group rocks backward */}
      <g className="arb-hips" style={{ transformOrigin: '100px 130px' }}>
        {/* inner thigh glow on the extended/abducted leg */}
        <g className="arb-target">
          <ellipse cx="110" cy="150" rx="10" ry="22" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        {/* torso */}
        <line x1="54" y1="130" x2="130" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* back supporting knee on floor */}
        <line x1="130" y1="130" x2="130" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot line */}
        <line x1="130" y1="172" x2="118" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* abducted leg out to the side */}
        <line x1="110" y1="130" x2="110" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="110" y1="172" x2="80" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot line */}
        <line x1="80" y1="172" x2="72" y2="168" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* backward arc at the hips */}
      <path
        d="M 118 122 A 14 10 0 0 1 132 114"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="arb-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="132,114 128,106 138,108" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
