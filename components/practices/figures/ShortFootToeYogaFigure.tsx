import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view close-up foot on floor; midfoot arch lifts slightly while toes stay down.
export function ShortFootToeYogaFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .sfty-arch { animation: sfty-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sfty-arch { animation-play-state: running; }
        @keyframes sfty-lift {
          0%   { transform: rotate(0deg) translateY(0); }
          55%  { transform: rotate(-5deg) translateY(-5px); }
          100% { transform: rotate(-4deg) translateY(-4px); }
        }
        .sfty-target { animation: sfty-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sfty-target { animation-play-state: running; }
        @keyframes sfty-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .sfty-second { animation: sfty-toes 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sfty-second { animation-play-state: running; }
        @keyframes sfty-toes {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(1px); }
        }
        .sfty-arrow { animation: sfty-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .sfty-arrow { animation-play-state: running; }
        @keyframes sfty-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="148" x2="186" y2="148" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="108" cy="149" rx="60" ry="4" fill="currentColor" opacity={0.08} />
      {/* heel on floor (fixed) */}
      <line x1="50" y1="148" x2="68" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* toes on floor (fixed) — secondary presses subtly 1px */}
      <g className="sfty-second" style={{ transformOrigin: '149px 148px' }}>
        <line x1="136" y1="148" x2="162" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* lower leg above heel */}
      <line x1="60" y1="148" x2="64" y2="100" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* midfoot arch segment lifts */}
      <g className="sfty-arch" style={{ transformOrigin: '90px 148px' }}>
        <line x1="68" y1="148" x2="136" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* arch curve hint */}
        <path d="M 68 148 Q 100 136 136 148" stroke="currentColor" strokeWidth="3" opacity="0.6" fill="none" />
        {/* arch glow rides the lifting midfoot segment */}
        <g className="sfty-target">
          <ellipse cx="102" cy="146" rx="26.4" ry="7.2" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arc — small up arc at the arch */}
      <path
        d="M 88 140 A 14 12 0 0 1 102 130"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="sfty-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="102,130 96,124 106,122" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
