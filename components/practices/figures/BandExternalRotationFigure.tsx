import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view; elbow bent 90deg at side, forearm group rotates outward ~45deg around the elbow.
export function BandExternalRotationFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ber-forearm { animation: ber-rotate 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ber-forearm { animation-play-state: running; }
        @keyframes ber-rotate { from { transform: rotate(0deg); } to { transform: rotate(45deg); } }
        .ber-target { animation: ber-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ber-target { animation-play-state: running; }
        @keyframes ber-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* wall anchor line */}
      <line x1="170" y1="100" x2="170" y2="160" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* neck + head */}
      <line x1="100" y1="126" x2="100" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm hangs — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="76" y1="134" x2="70" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* right upper arm, elbow bent 90deg at side — upper arm down to elbow */}
      <line x1="124" y1="134" x2="124" y2="156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* rotator cuff glow near shoulder joint of rotating arm — rides inside the forearm group */}
      <g className="ber-forearm" style={{ transformOrigin: '124px 156px' }}>
        {/* forearm goes inward toward centerline at rest */}
        <line x1="124" y1="156" x2="150" y2="156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* resistance band from hand to wall */}
        <line x1="150" y1="156" x2="170" y2="156" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        <g className="ber-target">
          <ellipse cx="124" cy="145" rx="10" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
