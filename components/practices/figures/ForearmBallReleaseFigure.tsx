import { FigureFrame, type FigureProps } from './FigureFrame'

// Forearm on table, small ball under it; forearm group slides back and forth over the ball.
export function ForearmBallReleaseFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .fbr-forearm { animation: fbr-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .fbr-forearm { animation-play-state: running; }
        @keyframes fbr-slide { from { transform: translateX(-8px); } to { transform: translateX(8px); } }
        .fbr-target { animation: fbr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .fbr-target { animation-play-state: running; }
        @keyframes fbr-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* table surface */}
      <line x1="40" y1="138" x2="160" y2="138" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ball (equipment) sitting on table */}
      <circle cx="100" cy="130" r="8" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      {/* forearm group slides over the ball — muscle belly glow rides the sliding forearm */}
      <g className="fbr-forearm" style={{ transformOrigin: '100px 126px' }}>
        <line x1="60" y1="126" x2="140" y2="126" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <g className="fbr-target">
          <ellipse cx="100" cy="126" rx="22" ry="7" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
