import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view all-fours: spine polyline group arches upward (cat) then sags downward (cow).
export function CatCowFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .cc-spine { animation: cc-arch 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cc-spine { animation-play-state: running; }
        @keyframes cc-arch {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-18px); }
          100% { transform: translateY(-16px); }
        }
        .cc-target { animation: cc-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cc-target { animation-play-state: running; }
        @keyframes cc-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .cc-second { animation: cc-head 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cc-second { animation-play-state: running; }
        @keyframes cc-head {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-12deg); }
          100% { transform: rotate(-10deg); }
        }
        .cc-arrow { animation: cc-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .cc-arrow { animation-play-state: running; }
        @keyframes cc-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="100" cy="173" rx="58" ry="4" fill="currentColor" opacity={0.08} />
      {/* front arms (fixed) */}
      <line x1="54" y1="130" x2="54" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* hand */}
      <circle cx="54" cy="172" r="3" fill="currentColor" opacity={0.3} />
      {/* back legs (fixed) */}
      <line x1="146" y1="130" x2="146" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* foot */}
      <line x1="146" y1="172" x2="158" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* neck + head (tilts with spine arch — cat curls head down, cow lifts) */}
      <g className="cc-second" style={{ transformOrigin: '54px 130px' }}>
        <line x1="54" y1="130" x2="40" y2="114" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="32" cy="106" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* animated spine group — whole spine works, so no de-emphasis */}
      <g className="cc-spine" style={{ transformOrigin: '100px 130px' }}>
        <polyline points="54,130 100,126 146,130" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
        {/* spine glow rides the moving spine */}
        <g className="cc-target">
          <ellipse cx="100" cy="127" rx="48" ry="11" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arc — upward arc above mid-spine */}
      <path
        d="M 86 108 A 16 12 0 0 1 114 108"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="cc-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="114,108 108,100 118,102" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
