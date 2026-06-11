import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-lying straight; top leg group lifts (~25deg around hip) and lowers.
export function SideLyingAbductionFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .sla-topleg { animation: sla-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sla-topleg { animation-play-state: running; }
        @keyframes sla-lift { from { transform: rotate(0deg); } to { transform: rotate(-25deg); } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso side-lying */}
      <line x1="70" y1="150" x2="140" y2="150" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head + neck */}
      <line x1="140" y1="150" x2="152" y2="142" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="158" cy="134" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* bottom straight leg (fixed) */}
      <line x1="70" y1="150" x2="22" y2="150" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* top straight leg lifts around hip */}
      <g className="sla-topleg" style={{ transformOrigin: '70px 150px' }}>
        <line x1="70" y1="150" x2="22" y2="150" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* lower arm supporting head */}
      <line x1="140" y1="150" x2="148" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* top arm resting on hip */}
      <line x1="110" y1="150" x2="104" y2="138" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </FigureFrame>
  )
}
