import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on back, ankle crossed over opposite knee making a "4"; legs group draws toward chest (~15deg).
export function FigureFourStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ffs-legs { animation: ffs-pull 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ffs-legs { animation-play-state: running; }
        @keyframes ffs-pull {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-16deg); }
          100% { transform: rotate(-15deg); }
        }
        .ffs-target { animation: ffs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ffs-target { animation-play-state: running; }
        @keyframes ffs-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ffs-second { animation: ffs-head 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ffs-second { animation-play-state: running; }
        @keyframes ffs-head {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(1px); }
        }
        .ffs-arrow { animation: ffs-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ffs-arrow { animation-play-state: running; }
        @keyframes ffs-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="110" cy="163" rx="52" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso + head lying flat (fixed) */}
      <line x1="80" y1="148" x2="140" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* neck */}
      <line x1="140" y1="148" x2="150" y2="140" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* head — lifts 1px as secondary */}
      <g className="ffs-second" style={{ transformOrigin: '156px 132px' }}>
        <circle cx="156" cy="132" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* arms reaching toward shins (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="120" y1="148" x2="106" y2="132" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="108" y1="148" x2="96" y2="130" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand circles */}
        <circle cx="106" cy="132" r="3" fill="currentColor" opacity={0.3} />
        <circle cx="96" cy="130" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* legs group rotates around hip, drawing toward chest */}
      <g className="ffs-legs" style={{ transformOrigin: '80px 148px' }}>
        {/* outer hip/glute glow on the crossed leg side */}
        <g className="ffs-target">
          <ellipse cx="68" cy="143" rx="19" ry="10" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        {/* bent support leg (thigh + shin) */}
        <line x1="80" y1="148" x2="62" y2="124" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="62" y1="124" x2="44" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* crossed leg: thigh diagonal + ankle resting on opposite knee making "4" */}
        <line x1="80" y1="148" x2="56" y2="138" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="56" y1="138" x2="62" y2="124" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot line */}
        <line x1="44" y1="148" x2="36" y2="152" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* pull-in arc at the shin */}
      <path
        d="M 52 136 A 12 10 0 0 0 62 122"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ffs-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="62,122 54,118 66,114" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
