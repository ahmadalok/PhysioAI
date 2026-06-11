import { FigureFrame, type FigureProps } from './FigureFrame'

// Seated on foam roller, hands behind for support; pelvis/torso slides a few px back and forth.
export function GluteFoamRollFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .gfr-body { animation: gfr-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gfr-body { animation-play-state: running; }
        @keyframes gfr-slide { from { transform: translateX(0); } to { transform: translateX(8px); } }
        .gfr-target { animation: gfr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gfr-target { animation-play-state: running; }
        @keyframes gfr-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* foam roller (equipment) on floor */}
      <circle cx="100" cy="156" r="12" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      {/* pelvis + torso + head + arms slide over roller */}
      <g className="gfr-body" style={{ transformOrigin: '100px 144px' }}>
        {/* glute glow over the roller, rides the sliding body */}
        <g className="gfr-target">
          <ellipse cx="100" cy="144" rx="18" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
        {/* seated torso leaning back slightly */}
        <line x1="100" y1="144" x2="100" y2="100" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="100" y1="100" x2="100" y2="90" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="81" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* left hand behind on floor for support — de-emphasise */}
        <g opacity={0.45}>
          <line x1="100" y1="120" x2="122" y2="138" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <line x1="122" y1="138" x2="136" y2="156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </g>
        {/* right hand behind on floor for support — de-emphasise */}
        <g opacity={0.45}>
          <line x1="100" y1="120" x2="78" y2="138" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <line x1="78" y1="138" x2="64" y2="156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </g>
        {/* bent legs / feet on floor — de-emphasise */}
        <g opacity={0.45}>
          <line x1="100" y1="144" x2="76" y2="126" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <line x1="76" y1="126" x2="56" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <line x1="100" y1="144" x2="124" y2="126" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <line x1="124" y1="126" x2="144" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
    </FigureFrame>
  )
}
