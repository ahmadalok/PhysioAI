import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on back, ankle crossed over opposite knee making a "4"; legs group draws toward chest (~15deg).
export function FigureFourStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ffs-legs { animation: ffs-pull 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ffs-legs { animation-play-state: running; }
        @keyframes ffs-pull { from { transform: rotate(0deg); } to { transform: rotate(-15deg); } }
        .ffs-target { animation: ffs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ffs-target { animation-play-state: running; }
        @keyframes ffs-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso + head lying flat (fixed) */}
      <line x1="80" y1="148" x2="140" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="140" y1="148" x2="150" y2="140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="156" cy="132" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* arms reaching toward shins (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="120" y1="148" x2="106" y2="132" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="108" y1="148" x2="96" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* legs group rotates around hip, drawing toward chest */}
      <g className="ffs-legs" style={{ transformOrigin: '80px 148px' }}>
        {/* outer hip/glute glow on the crossed leg side */}
        <g className="ffs-target">
          <ellipse cx="68" cy="143" rx="16" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
        {/* bent support leg (thigh + shin) */}
        <line x1="80" y1="148" x2="62" y2="124" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="62" y1="124" x2="44" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* crossed leg: thigh diagonal + ankle resting on opposite knee making "4" */}
        <line x1="80" y1="148" x2="56" y2="138" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="56" y1="138" x2="62" y2="124" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
