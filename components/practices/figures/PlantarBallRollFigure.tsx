import { FigureFrame, type FigureProps } from './FigureFrame'

// Seated foot on a small ball; foot group slides back and forth ~10px over the ball.
export function PlantarBallRollFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .pbr-foot { animation: pbr-roll 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .pbr-foot { animation-play-state: running; }
        @keyframes pbr-roll { from { transform: translateX(0); } to { transform: translateX(10px); } }
        .pbr-target { animation: pbr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .pbr-target { animation-play-state: running; }
        @keyframes pbr-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="158" x2="186" y2="158" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* seat (equipment) */}
      <line x1="54" y1="110" x2="110" y2="110" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      {/* torso seated */}
      <line x1="80" y1="110" x2="80" y2="70" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head */}
      <line x1="80" y1="70" x2="80" y2="62" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="80" cy="53" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* thigh on seat */}
      <line x1="80" y1="110" x2="130" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* shin downward */}
      <line x1="130" y1="110" x2="130" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* ball on floor (equipment) */}
      <circle cx="118" cy="152" r="6" stroke="currentColor" strokeWidth="3" opacity="0.6" fill="none" />
      {/* foot group slides over ball */}
      <g className="pbr-foot" style={{ transformOrigin: '130px 158px' }}>
        <line x1="112" y1="158" x2="138" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* sole/arch glow rides the sliding foot group */}
        <g className="pbr-target">
          <ellipse cx="118" cy="158" rx="12" ry="5" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
