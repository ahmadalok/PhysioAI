import { FigureFrame, type FigureProps } from './FigureFrame'

// Half-kneeling lunge; pelvis/torso group shifts forward (~10px) over the front foot.
export function HipFlexorStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .hfs-upper { animation: hfs-shift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .hfs-upper { animation-play-state: running; }
        @keyframes hfs-shift { from { transform: translateX(0); } to { transform: translateX(10px); } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* back shin/knee on floor (fixed) */}
      <line x1="68" y1="130" x2="68" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* front foot flat on floor (fixed) */}
      <line x1="140" y1="168" x2="156" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* front shin (fixed) */}
      <line x1="140" y1="130" x2="140" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* pelvis + torso + head shifts forward */}
      <g className="hfs-upper" style={{ transformOrigin: '100px 130px' }}>
        {/* thigh back leg */}
        <line x1="68" y1="130" x2="100" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* thigh front leg */}
        <line x1="100" y1="130" x2="140" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* torso upright */}
        <line x1="100" y1="130" x2="100" y2="90" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="100" y1="90" x2="100" y2="80" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="71" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* arms */}
        <line x1="100" y1="98" x2="118" y2="112" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="98" x2="82" y2="112" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
