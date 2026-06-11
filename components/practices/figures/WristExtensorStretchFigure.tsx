import { FigureFrame, type FigureProps } from './FigureFrame'

// Arm out straight; opposite hand bends wrist down — hand group rotates ~40deg down around wrist point.
export function WristExtensorStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wes-hand { animation: wes-bend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wes-hand { animation-play-state: running; }
        @keyframes wes-bend {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(40deg); }
          100% { transform: rotate(38deg); }
        }
        .wes-target { animation: wes-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wes-target { animation-play-state: running; }
        @keyframes wes-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .wes-second { animation: wes-settle 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wes-second { animation-play-state: running; }
        @keyframes wes-settle {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(0px); }
        }
        .wes-arrow { animation: wes-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .wes-arrow { animation-play-state: running; }
        @keyframes wes-dash { to { stroke-dashoffset: -16; } }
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
      {/* top-of-forearm extensor glow — static forearm */}
      <g className="wes-target">
        <ellipse cx="128" cy="131" rx="21.6" ry="7.2" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* hand group bends down at wrist — forearm settles slightly */}
      <g className="wes-second" style={{ transformOrigin: '104px 134px' }}>
        <line x1="104" y1="134" x2="152" y2="134" stroke="currentColor" strokeWidth="2" opacity={0.15} strokeLinecap="round" />
      </g>
      {/* hand group bends down at wrist (wrist at x=152) */}
      <g className="wes-hand" style={{ transformOrigin: '152px 134px' }}>
        <line x1="152" y1="134" x2="168" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="168" cy="134" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* right hand pressing on left hand */}
      <line x1="56" y1="134" x2="64" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <line x1="64" y1="110" x2="148" y2="136" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      {/* hand pressing */}
      <circle cx="148" cy="136" r="3" fill="currentColor" opacity={0.6} />
      {/* direction arc at the bent hand */}
      <path
        d="M 160 126 A 12 10 0 0 1 172 136"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="wes-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="172,136 164,132 172,128" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
