import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying, one knee bent; head+shoulders group lifts slightly (~8px) keeping lower back flat.
export function McGillCurlUpFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .mcu-upper { animation: mcu-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .mcu-upper { animation-play-state: running; }
        @keyframes mcu-lift {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(-9px); }
          100% { transform: translateY(-8px); }
        }
        .mcu-target { animation: mcu-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .mcu-target { animation-play-state: running; }
        @keyframes mcu-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .mcu-second { animation: mcu-knee 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .mcu-second { animation-play-state: running; }
        @keyframes mcu-knee {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(1px); }
          100% { transform: translateX(1px); }
        }
        .mcu-arrow { animation: mcu-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .mcu-arrow { animation-play-state: running; }
        @keyframes mcu-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="163" rx="54" ry="4" fill="currentColor" opacity={0.08} />
      {/* lower torso / pelvis (fixed flat on floor) */}
      <line x1="100" y1="154" x2="66" y2="154" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* straight leg (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="66" y1="154" x2="20" y2="154" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot line */}
        <line x1="20" y1="154" x2="14" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* bent knee leg steadies subtly as secondary */}
      <g className="mcu-second" style={{ transformOrigin: '118px 130px' }}>
        <g opacity={0.18}>
          <line x1="100" y1="154" x2="118" y2="130" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <line x1="118" y1="130" x2="146" y2="154" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          {/* foot line */}
          <line x1="146" y1="154" x2="154" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        </g>
      </g>
      {/* head + shoulders group lifts upward */}
      <g className="mcu-upper" style={{ transformOrigin: '100px 154px' }}>
        {/* upper abdomen/core glow rides the lifting segment */}
        <g className="mcu-target">
          <ellipse cx="117" cy="154" rx="24" ry="10" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        {/* upper torso */}
        <line x1="100" y1="154" x2="134" y2="154" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head */}
        <line x1="134" y1="154" x2="146" y2="146" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="152" cy="138" r="9" fill="currentColor" opacity={0.3} />
        {/* hands placed on thighs */}
        <line x1="116" y1="154" x2="114" y2="138" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="114" cy="138" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* short upward arc at head/shoulders */}
      <path
        d="M 142 146 A 10 10 0 0 1 158 142"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="mcu-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="158,142 152,136 162,134" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
