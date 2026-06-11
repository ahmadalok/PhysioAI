import { FigureFrame, type FigureProps } from './FigureFrame'

// Hands on wall, back leg straight heel down; hips group shifts forward ~8px deepening the calf stretch.
export function WallCalfStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wcs-hips { animation: wcs-lean 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wcs-hips { animation-play-state: running; }
        @keyframes wcs-lean { from { transform: translateX(0); } to { transform: translateX(8px); } }
        .wcs-target { animation: wcs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wcs-target { animation-play-state: running; }
        @keyframes wcs-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* wall */}
      <line x1="154" y1="30" x2="154" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* back foot heel on floor (fixed) */}
      <line x1="28" y1="172" x2="48" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* back shin + leg straight (fixed) — calf glow is static on the back leg */}
      <line x1="38" y1="172" x2="90" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* calf glow — static on the straight back leg, midpoint of the shin */}
      <g className="wcs-target">
        <ellipse cx="58" cy="164" rx="9" ry="14" fill="currentColor" opacity={0.18} stroke="none" transform="rotate(-25 58 164)" />
      </g>
      {/* hips + torso + front leg + arms group shifts forward */}
      <g className="wcs-hips" style={{ transformOrigin: '90px 148px' }}>
        {/* front shin vertical */}
        <line x1="106" y1="148" x2="106" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* front foot */}
        <line x1="96" y1="172" x2="116" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* torso leaning forward */}
        <line x1="90" y1="148" x2="120" y2="108" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="120" y1="108" x2="126" y2="98" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="130" cy="90" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* arms on wall */}
        <line x1="114" y1="118" x2="154" y2="108" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="114" y1="118" x2="154" y2="118" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
