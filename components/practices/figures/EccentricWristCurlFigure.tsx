import { FigureFrame, type FigureProps } from './FigureFrame'

// Forearm on table edge, dumbbell in hand; hand group lowers slowly (rotates down around wrist).
export function EccentricWristCurlFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ewc-hand { animation: ewc-lower 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ewc-hand { animation-play-state: running; }
        @keyframes ewc-lower { from { transform: rotate(0deg); } to { transform: rotate(35deg); } }
        .ewc-target { animation: ewc-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ewc-target { animation-play-state: running; }
        @keyframes ewc-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* table edge */}
      <line x1="40" y1="130" x2="160" y2="130" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* forearm resting on table */}
      <line x1="60" y1="130" x2="130" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* flexor glow — underside of forearm near wrist, static on the planted forearm */}
      <g className="ewc-target">
        <ellipse cx="110" cy="133" rx="18" ry="6" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* hand group + dumbbell rotates around wrist */}
      <g className="ewc-hand" style={{ transformOrigin: '130px 130px' }}>
        {/* hand */}
        <line x1="130" y1="130" x2="146" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* dumbbell: bar + two weight circles */}
        <line x1="144" y1="124" x2="144" y2="136" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        <circle cx="144" cy="122" r="4" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="144" cy="138" r="4" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      </g>
    </FigureFrame>
  )
}
