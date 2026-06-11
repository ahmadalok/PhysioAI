import { FigureFrame, type FigureProps } from './FigureFrame'

// Plank side view: torso group dips slightly (small translateY) between shoulder blades while arms stay straight.
export function ScapularPushUpFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .spu-torso { animation: spu-dip 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .spu-torso { animation-play-state: running; }
        @keyframes spu-dip {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(10px); }
          100% { transform: translateY(9px); }
        }
        .spu-target { animation: spu-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .spu-target { animation-play-state: running; }
        @keyframes spu-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .spu-second { animation: spu-head 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .spu-second { animation-play-state: running; }
        @keyframes spu-head {
          0%   { transform: translateY(0) rotate(0deg); }
          55%  { transform: translateY(10px) rotate(-3deg); }
          100% { transform: translateY(9px) rotate(-2deg); }
        }
        .spu-arrow { animation: spu-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .spu-arrow { animation-play-state: running; }
        @keyframes spu-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="158" x2="186" y2="158" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="159" rx="64" ry="4" fill="currentColor" opacity={0.08} />
      {/* arms stay fixed */}
      <line x1="48" y1="130" x2="48" y2="158" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* hand */}
      <circle cx="48" cy="158" r="3" fill="currentColor" opacity={0.3} />
      <line x1="152" y1="116" x2="152" y2="158" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* hand */}
      <circle cx="152" cy="158" r="3" fill="currentColor" opacity={0.3} />
      {/* torso + main body dips */}
      <g className="spu-torso" style={{ transformOrigin: '100px 130px' }}>
        {/* torso line */}
        <line x1="48" y1="130" x2="152" y2="116" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* legs — non-working, de-emphasise */}
        <g opacity={0.18}>
          <line x1="48" y1="130" x2="28" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          {/* foot */}
          <line x1="28" y1="158" x2="14" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        </g>
        {/* shoulder blade / upper back glow rides the dipping torso */}
        <g className="spu-target">
          <ellipse cx="80" cy="126" rx="26" ry="11" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* head tilts slightly with dip */}
      <g className="spu-second" style={{ transformOrigin: '162px 108px' }}>
        {/* head + neck (animates separately so head follows torso dip) */}
        <line x1="152" y1="116" x2="162" y2="108" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="168" cy="100" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc — downward arc above the upper back mid-point */}
      <path
        d="M 80 108 A 12 10 0 0 1 96 114"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="spu-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="96,114 90,106 100,106" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
