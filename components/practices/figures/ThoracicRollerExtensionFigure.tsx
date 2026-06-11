import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying back over foam roller at mid-back; upper torso+head group extends backward (~15deg).
export function ThoracicRollerExtensionFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .tre-upper { animation: tre-extend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tre-upper { animation-play-state: running; }
        @keyframes tre-extend {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(16deg); }
          100% { transform: rotate(15deg); }
        }
        .tre-target { animation: tre-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tre-target { animation-play-state: running; }
        @keyframes tre-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .tre-second { animation: tre-arms 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tre-second { animation-play-state: running; }
        @keyframes tre-arms {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-2deg); }
          100% { transform: rotate(-2deg); }
        }
        .tre-arrow { animation: tre-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .tre-arrow { animation-play-state: running; }
        @keyframes tre-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="169" rx="56" ry="4" fill="currentColor" opacity={0.08} />
      {/* foam roller (equipment) at mid-back */}
      <circle cx="100" cy="158" r="12" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      {/* mid-back glow — static at roller contact */}
      <g className="tre-target">
        <ellipse cx="100" cy="152" rx="24" ry="10" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* lower body: knees bent, feet flat (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="100" y1="152" x2="68" y2="152" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="68" y1="152" x2="50" y2="128" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="50" y1="128" x2="30" y2="152" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot lines */}
        <line x1="30" y1="152" x2="20" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* upper torso + head extends back over roller */}
      <g className="tre-upper" style={{ transformOrigin: '100px 152px' }}>
        <line x1="100" y1="152" x2="148" y2="152" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head */}
        <line x1="148" y1="152" x2="160" y2="144" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="166" cy="136" r="9" fill="currentColor" opacity={0.3} />
        {/* arms crossed over chest — follow along subtly as secondary */}
        <g className="tre-second" style={{ transformOrigin: '126px 147px' }}>
          <line x1="120" y1="152" x2="130" y2="142" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
          <line x1="132" y1="152" x2="122" y2="142" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
          {/* hand circles */}
          <circle cx="130" cy="142" r="3" fill="currentColor" opacity={0.3} />
          <circle cx="122" cy="142" r="3" fill="currentColor" opacity={0.3} />
        </g>
      </g>
      {/* back-arc over the roller */}
      <path
        d="M 112 148 A 16 12 0 0 1 128 140"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="tre-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="128,140 122,134 132,132" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
