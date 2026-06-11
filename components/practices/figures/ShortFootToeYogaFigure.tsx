import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view close-up foot on floor; midfoot arch lifts slightly while toes stay down.
export function ShortFootToeYogaFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .sfty-arch { animation: sfty-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sfty-arch { animation-play-state: running; }
        @keyframes sfty-lift { from { transform: rotate(0deg) translateY(0); } to { transform: rotate(-4deg) translateY(-4px); } }
        .sfty-target { animation: sfty-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sfty-target { animation-play-state: running; }
        @keyframes sfty-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="148" x2="186" y2="148" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* heel on floor (fixed) */}
      <line x1="50" y1="148" x2="68" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* toes on floor (fixed) */}
      <line x1="136" y1="148" x2="162" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* lower leg above heel */}
      <line x1="60" y1="148" x2="64" y2="100" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* midfoot arch segment lifts */}
      <g className="sfty-arch" style={{ transformOrigin: '90px 148px' }}>
        <line x1="68" y1="148" x2="136" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* arch curve hint */}
        <path d="M 68 148 Q 100 136 136 148" stroke="currentColor" strokeWidth="3" opacity="0.6" fill="none" />
        {/* arch glow rides the lifting midfoot segment */}
        <g className="sfty-target">
          <ellipse cx="102" cy="146" rx="22" ry="6" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
