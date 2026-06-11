import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-lying straight; top leg group lifts (~25deg around hip) and lowers.
export function SideLyingAbductionFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .sla-topleg { animation: sla-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sla-topleg { animation-play-state: running; }
        @keyframes sla-lift {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-26deg); }
          100% { transform: rotate(-25deg); }
        }
        .sla-target { animation: sla-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sla-target { animation-play-state: running; }
        @keyframes sla-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .sla-second { animation: sla-waist 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sla-second { animation-play-state: running; }
        @keyframes sla-waist {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(1px); }
        }
        .sla-arrow { animation: sla-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .sla-arrow { animation-play-state: running; }
        @keyframes sla-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="163" rx="58" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso side-lying — supporting waist compresses 1px as secondary */}
      <g className="sla-second" style={{ transformOrigin: '105px 150px' }}>
        <line x1="70" y1="150" x2="140" y2="150" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head */}
        <line x1="140" y1="150" x2="152" y2="142" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="158" cy="134" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* bottom straight leg (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="70" y1="150" x2="22" y2="150" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot line */}
        <line x1="22" y1="150" x2="14" y2="156" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* top straight leg lifts around hip */}
      <g className="sla-topleg" style={{ transformOrigin: '70px 150px' }}>
        {/* side-of-hip glow rides the lifting leg */}
        <g className="sla-target">
          <ellipse cx="58" cy="148" rx="19" ry="8" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        <line x1="70" y1="150" x2="22" y2="150" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot line */}
        <line x1="22" y1="150" x2="14" y2="156" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* lower arm supporting head — de-emphasise */}
      <g opacity={0.18}>
        <line x1="140" y1="150" x2="148" y2="134" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="148" cy="134" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* top arm resting on hip — de-emphasise */}
      <g opacity={0.18}>
        <line x1="110" y1="150" x2="104" y2="138" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="104" cy="138" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* rising arc at the ankle */}
      <path
        d="M 30 150 A 12 10 0 0 1 22 138"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="sla-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="22,138 16,132 26,130" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
