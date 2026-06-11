import { FigureFrame, type FigureProps } from './FigureFrame'

// Arm out straight; opposite hand bends wrist up (palm-forward) — hand group rotates ~40deg up around wrist.
export function WristFlexorStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wfs-hand { animation: wfs-bend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wfs-hand { animation-play-state: running; }
        @keyframes wfs-bend {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-40deg); }
          100% { transform: rotate(-38deg); }
        }
        .wfs-target { animation: wfs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wfs-target { animation-play-state: running; }
        @keyframes wfs-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .wfs-second { animation: wfs-settle 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wfs-second { animation-play-state: running; }
        @keyframes wfs-settle {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(-1px); }
          100% { transform: translateY(0px); }
        }
        .wfs-arrow { animation: wfs-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .wfs-arrow { animation-play-state: running; }
        @keyframes wfs-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* torso */}
      <line x1="80" y1="130" x2="80" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="80" y1="172" x2="66" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="80" y1="172" x2="94" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* short neck + head */}
      <line x1="80" y1="130" x2="80" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <circle cx="80" cy="107" r="9" fill="currentColor" opacity={0.3} />
      {/* shoulders */}
      <line x1="56" y1="134" x2="104" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* left arm reaching out straight to the right */}
      <line x1="104" y1="134" x2="152" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* underside-of-forearm flexor glow — static forearm */}
      <g className="wfs-target">
        <ellipse cx="128" cy="137" rx="21.6" ry="7.2" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* forearm settles subtly (secondary) */}
      <g className="wfs-second" style={{ transformOrigin: '104px 134px' }}>
        <line x1="104" y1="134" x2="152" y2="134" stroke="currentColor" strokeWidth="2" opacity={0.15} strokeLinecap="round" />
      </g>
      {/* hand group bends up at wrist (wrist at x=152) */}
      <g className="wfs-hand" style={{ transformOrigin: '152px 134px' }}>
        <line x1="152" y1="134" x2="168" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="168" cy="134" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* right arm reaching to assist/press hand back */}
      <line x1="56" y1="134" x2="62" y2="158" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <line x1="62" y1="158" x2="148" y2="132" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      {/* pressing hand */}
      <circle cx="148" cy="132" r="3" fill="currentColor" opacity={0.6} />
      {/* direction arc at the bent hand (upward) */}
      <path
        d="M 160 142 A 12 10 0 0 0 172 132"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="wfs-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="172,132 164,136 172,140" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
