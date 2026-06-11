import { FigureFrame, type FigureProps } from './FigureFrame'

// Forearm on table, small ball under it; forearm group slides back and forth over the ball.
export function ForearmBallReleaseFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .fbr-forearm { animation: fbr-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .fbr-forearm { animation-play-state: running; }
        @keyframes fbr-slide {
          0%   { transform: translateX(-8px); }
          55%  { transform: translateX(8px); }
          100% { transform: translateX(7px); }
        }
        .fbr-target { animation: fbr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .fbr-target { animation-play-state: running; }
        @keyframes fbr-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .fbr-second { animation: fbr-flex 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .fbr-second { animation-play-state: running; }
        @keyframes fbr-flex {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(-2px); }
          100% { transform: translateY(-1px); }
        }
        .fbr-arrow { animation: fbr-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .fbr-arrow { animation-play-state: running; }
        @keyframes fbr-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* table surface */}
      <line x1="40" y1="138" x2="160" y2="138" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ball (equipment) sitting on table */}
      <circle cx="100" cy="130" r="8" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      {/* forearm group slides over the ball — muscle belly glow rides the sliding forearm */}
      <g className="fbr-forearm" style={{ transformOrigin: '100px 126px' }}>
        <line x1="60" y1="126" x2="140" y2="126" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circles at each end */}
        <circle cx="60" cy="126" r="3" fill="currentColor" opacity={0.3} />
        <circle cx="140" cy="126" r="3" fill="currentColor" opacity={0.3} />
        <g className="fbr-target">
          <ellipse cx="100" cy="126" rx="26.4" ry="8.4" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* fingers flex subtly (secondary) near the end of the forearm */}
      <g className="fbr-second" style={{ transformOrigin: '136px 126px' }}>
        <line x1="136" y1="126" x2="142" y2="120" stroke="currentColor" strokeWidth="2" opacity={0.35} strokeLinecap="round" />
        <line x1="138" y1="126" x2="144" y2="122" stroke="currentColor" strokeWidth="2" opacity={0.35} strokeLinecap="round" />
      </g>
      {/* direction arc — back-and-forth arc above the forearm */}
      <path
        d="M 84 118 A 16 10 0 0 1 116 118"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="fbr-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="116,118 108,114 116,110" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
