import { FigureFrame, type FigureProps } from './FigureFrame'

// Forearm on table edge, dumbbell in hand; hand group lowers slowly (rotates down around wrist).
export function EccentricWristCurlFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ewc-hand { animation: ewc-lower 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ewc-hand { animation-play-state: running; }
        @keyframes ewc-lower {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(35deg); }
          100% { transform: rotate(33deg); }
        }
        .ewc-target { animation: ewc-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ewc-target { animation-play-state: running; }
        @keyframes ewc-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ewc-second { animation: ewc-steady 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ewc-second { animation-play-state: running; }
        @keyframes ewc-steady {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(0px); }
        }
        .ewc-arrow { animation: ewc-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ewc-arrow { animation-play-state: running; }
        @keyframes ewc-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* table edge */}
      <line x1="40" y1="130" x2="160" y2="130" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* forearm resting on table */}
      <line x1="60" y1="130" x2="130" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* flexor glow — underside of forearm near wrist, static */}
      <g className="ewc-target">
        <ellipse cx="110" cy="133" rx="21.6" ry="7.2" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* upper arm steadies (secondary) */}
      <g className="ewc-second" style={{ transformOrigin: '60px 130px' }}>
        <line x1="60" y1="130" x2="60" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* hand group + dumbbell rotates around wrist */}
      <g className="ewc-hand" style={{ transformOrigin: '130px 130px' }}>
        {/* hand */}
        <line x1="130" y1="130" x2="146" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="146" cy="130" r="3" fill="currentColor" opacity={0.3} />
        {/* dumbbell: bar + two weight circles */}
        <line x1="144" y1="124" x2="144" y2="136" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        <circle cx="144" cy="122" r="4" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="144" cy="138" r="4" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      </g>
      {/* direction arc — downward arc at the dumbbell */}
      <path
        d="M 148 122 A 12 10 0 0 1 158 132"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ewc-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="158,132 150,128 158,124" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
