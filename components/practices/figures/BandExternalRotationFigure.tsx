import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view; elbow bent 90deg at side, forearm group rotates outward ~45deg around the elbow.
export function BandExternalRotationFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ber-forearm { animation: ber-rotate 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ber-forearm { animation-play-state: running; }
        @keyframes ber-rotate { from { transform: rotate(0deg); } to { transform: rotate(45deg); } }
      `}</style>
      {/* wall anchor line */}
      <line x1="170" y1="100" x2="170" y2="160" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs */}
      <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head */}
      <line x1="100" y1="126" x2="100" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm hangs */}
      <line x1="76" y1="134" x2="70" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* right upper arm, elbow bent 90deg at side — upper arm down to elbow */}
      <line x1="124" y1="134" x2="124" y2="156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* forearm rotates around elbow outward */}
      <g className="ber-forearm" style={{ transformOrigin: '124px 156px' }}>
        {/* forearm goes inward toward centerline at rest */}
        <line x1="124" y1="156" x2="150" y2="156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* resistance band from hand to wall */}
        <line x1="150" y1="156" x2="170" y2="156" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
