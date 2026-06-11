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
        .cc-target { animation: cc-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cc-target { animation-play-state: running; }
        @keyframes cc-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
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
      {/* animated spine group — whole spine works, so no de-emphasis */}
      <g className="cc-spine" style={{ transformOrigin: '100px 130px' }}>
        <polyline points="54,130 100,126 146,130" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* spine glow rides the moving spine */}
        <g className="cc-target">
          <ellipse cx="100" cy="127" rx="40" ry="9" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
