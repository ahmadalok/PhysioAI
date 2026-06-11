import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing on step edge on balls of feet; body group lowers heels below step line slowly.
export function EccentricHeelDropFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ehd-body { animation: ehd-lower 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ehd-body { animation-play-state: running; }
        @keyframes ehd-lower {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(11px); }
          100% { transform: translateY(10px); }
        }
        .ehd-target { animation: ehd-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ehd-target { animation-play-state: running; }
        @keyframes ehd-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ehd-second { animation: ehd-hands 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ehd-second { animation-play-state: running; }
        @keyframes ehd-hands {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(1px); }
        }
        .ehd-arrow { animation: ehd-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ehd-arrow { animation-play-state: running; }
        @keyframes ehd-dash { to { stroke-dashoffset: -16; } }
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
        <line x1="88" y1="128" x2="88" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="112" y1="128" x2="112" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* balls of feet on step edge */}
        <line x1="82" y1="148" x2="96" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="106" y1="148" x2="120" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* torso */}
        <path d="M 100 128 Q 101 105 100 82" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
        {/* short neck line */}
        <line x1="100" y1="82" x2="100" y2="73" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* head */}
        <circle cx="100" cy="64" r="9" fill="currentColor" opacity={0.3} />
        {/* calf glow rides the lowering body group — lower leg region */}
        <g className="ehd-target">
          <ellipse cx="88" cy="140" rx="8.4" ry="10.8" fill="#e11d48" opacity={0.8} stroke="none" />
          <ellipse cx="112" cy="140" rx="8.4" ry="10.8" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* arms out for balance — secondary steady 1px */}
      <g className="ehd-second" style={{ transformOrigin: '100px 96px' }}>
        <line x1="100" y1="96" x2="72" y2="108" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="100" y1="96" x2="128" y2="108" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circles */}
        <circle cx="72" cy="108" r="3" fill="currentColor" opacity={0.3} />
        <circle cx="128" cy="108" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc — down arc at the heels below the step */}
      <path
        d="M 82 152 A 12 10 0 0 1 88 162"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ehd-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="88,162 82,156 94,158" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
