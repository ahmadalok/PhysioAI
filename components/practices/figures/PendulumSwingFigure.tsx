import { FigureFrame, type FigureProps } from './FigureFrame'

// Bent-over side view, supporting hand on table; hanging arm group swings -12..12deg around the shoulder.
export function PendulumSwingFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ps-arm { animation: ps-swing 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ps-arm { animation-play-state: running; }
        @keyframes ps-swing { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }
      `}</style>
      {/* table */}
      <line x1="14" y1="110" x2="100" y2="110" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="188" x2="186" y2="188" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso bent horizontal */}
      <line x1="60" y1="110" x2="130" y2="120" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head (side) */}
      <line x1="60" y1="110" x2="48" y2="102" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="40" cy="94" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* legs */}
      <line x1="130" y1="120" x2="118" y2="188" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="130" y1="120" x2="142" y2="188" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* supporting arm on table */}
      <line x1="60" y1="110" x2="38" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* hanging arm swings around shoulder */}
      <g className="ps-arm" style={{ transformOrigin: '110px 118px' }}>
        <line x1="110" y1="118" x2="110" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
