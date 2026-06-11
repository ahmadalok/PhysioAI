import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying back over foam roller at mid-back; upper torso+head group extends backward (~15deg).
export function ThoracicRollerExtensionFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .tre-upper { animation: tre-extend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tre-upper { animation-play-state: running; }
        @keyframes tre-extend { from { transform: rotate(0deg); } to { transform: rotate(15deg); } }
        .tre-target { animation: tre-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tre-target { animation-play-state: running; }
        @keyframes tre-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* foam roller (equipment) at mid-back */}
      <circle cx="100" cy="158" r="12" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      {/* mid-back glow — static at roller contact */}
      <g className="tre-target">
        <ellipse cx="100" cy="152" rx="20" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* lower body: knees bent, feet flat (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="100" y1="152" x2="68" y2="152" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="68" y1="152" x2="50" y2="128" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="128" x2="30" y2="152" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* upper torso + head extends back over roller */}
      <g className="tre-upper" style={{ transformOrigin: '100px 152px' }}>
        <line x1="100" y1="152" x2="148" y2="152" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="148" y1="152" x2="160" y2="144" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="166" cy="136" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* arms crossed over chest */}
        <line x1="120" y1="152" x2="130" y2="142" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="132" y1="152" x2="122" y2="142" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
