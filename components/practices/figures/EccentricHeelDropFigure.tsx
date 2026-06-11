import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing on step edge on balls of feet; body group lowers heels below step line slowly.
export function EccentricHeelDropFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ehd-body { animation: ehd-lower 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ehd-body { animation-play-state: running; }
        @keyframes ehd-lower { from { transform: translateY(0); } to { transform: translateY(10px); } }
        .ehd-target { animation: ehd-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ehd-target { animation-play-state: running; }
        @keyframes ehd-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* step edge (equipment) */}
      <line x1="30" y1="148" x2="170" y2="148" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      {/* step riser */}
      <line x1="30" y1="148" x2="30" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      <line x1="170" y1="148" x2="170" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* whole body group translates down */}
      <g className="ehd-body" style={{ transformOrigin: '100px 148px' }}>
        {/* legs */}
        <line x1="88" y1="128" x2="88" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="112" y1="128" x2="112" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* balls of feet on step edge */}
        <line x1="82" y1="148" x2="96" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="106" y1="148" x2="120" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* torso */}
        <line x1="100" y1="128" x2="100" y2="82" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="100" y1="82" x2="100" y2="73" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="64" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* arms out for balance */}
        <line x1="100" y1="96" x2="72" y2="108" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="96" x2="128" y2="108" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* calf glow rides the lowering body group — lower leg region */}
        <g className="ehd-target">
          <ellipse cx="88" cy="140" rx="7" ry="9" fill="currentColor" opacity={0.18} stroke="none" />
          <ellipse cx="112" cy="140" rx="7" ry="9" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
