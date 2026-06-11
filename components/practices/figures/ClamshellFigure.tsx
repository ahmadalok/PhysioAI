import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-lying, knees bent stacked; top knee/thigh group opens upward (~35deg) keeping feet together.
export function ClamshellFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .cs-topleg { animation: cs-open 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cs-topleg { animation-play-state: running; }
        @keyframes cs-open {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-36deg); }
          100% { transform: rotate(-35deg); }
        }
        .cs-target { animation: cs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cs-target { animation-play-state: running; }
        @keyframes cs-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .cs-second { animation: cs-pelvis 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cs-second { animation-play-state: running; }
        @keyframes cs-pelvis {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(1px); }
        }
        .cs-arrow { animation: cs-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .cs-arrow { animation-play-state: running; }
        @keyframes cs-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="163" rx="54" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso side-lying — pelvis steadies with counter-roll as secondary */}
      <g className="cs-second" style={{ transformOrigin: '98px 148px' }}>
        <line x1="60" y1="148" x2="136" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head */}
        <line x1="136" y1="148" x2="148" y2="140" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="154" cy="132" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* bottom leg: thigh + shin (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="60" y1="148" x2="44" y2="128" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="44" y1="128" x2="20" y2="148" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot line */}
        <line x1="20" y1="148" x2="14" y2="154" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* top knee opens around hip, feet stay together */}
      <g className="cs-topleg" style={{ transformOrigin: '60px 148px' }}>
        {/* gluteus medius glow rides the opening thigh */}
        <g className="cs-target">
          <ellipse cx="52" cy="140" rx="17" ry="8" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        <line x1="60" y1="148" x2="44" y2="128" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="44" y1="128" x2="20" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot line */}
        <line x1="20" y1="148" x2="14" y2="154" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* supporting arm — de-emphasise */}
      <g opacity={0.18}>
        <line x1="110" y1="148" x2="128" y2="132" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="128" cy="132" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* opening arc at the knee */}
      <path
        d="M 40 134 A 14 10 0 0 1 50 122"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="cs-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="50,122 44,116 54,114" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
