import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view all-fours: spine polyline group arches upward (cat) then sags downward (cow).
export function CatCowFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .cc-spine { animation: cc-arch 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cc-spine { animation-play-state: running; }
        @keyframes cc-arch {
          from { transform: translateY(0); }
          to { transform: translateY(-18px); }
        }
      `}</style>
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* front arms (fixed) */}
      <line x1="54" y1="130" x2="54" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* back legs (fixed) */}
      <line x1="146" y1="130" x2="146" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head (fixed base, connects to spine) */}
      <line x1="54" y1="130" x2="40" y2="114" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="106" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* animated spine group */}
      <g className="cc-spine" style={{ transformOrigin: '100px 130px' }}>
        <polyline points="54,130 100,126 146,130" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
