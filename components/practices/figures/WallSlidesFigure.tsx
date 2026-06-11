import { FigureFrame, type FigureProps } from './FigureFrame'

// Side view against a wall: forearm/upper-arm group slides vertically up the wall.
export function WallSlidesFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ws-arms { animation: ws-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ws-arms { animation-play-state: running; }
        @keyframes ws-slide { from { transform: translateY(0); } to { transform: translateY(-28px); } }
        .ws-target { animation: ws-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ws-target { animation-play-state: running; }
        @keyframes ws-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* wall */}
      <line x1="148" y1="20" x2="148" y2="180" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="60" y1="180" x2="180" y2="180" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* body: legs — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="94" y1="158" x2="82" y2="180" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="94" y1="158" x2="106" y2="180" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* torso */}
      <line x1="94" y1="118" x2="94" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head */}
      <line x1="94" y1="114" x2="94" y2="104" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="94" cy="93" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* scapula / lower trap glow — rides static torso position */}
      <g className="ws-target">
        <ellipse cx="104" cy="128" rx="14" ry="9" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* arms slide up the wall; start at elbow ~90deg bend touching wall */}
      <g className="ws-arms" style={{ transformOrigin: '110px 122px' }}>
        {/* upper arm from shoulder to elbow */}
        <line x1="110" y1="122" x2="138" y2="122" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* forearm from elbow up the wall */}
        <line x1="138" y1="122" x2="148" y2="100" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
