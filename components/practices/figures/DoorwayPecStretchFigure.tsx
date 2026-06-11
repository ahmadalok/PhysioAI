import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view in a doorway: torso leans forward (translateX), bent arms rest on the door frame.
export function DoorwayPecStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .dps-torso { animation: dps-lean 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dps-torso { animation-play-state: running; }
        @keyframes dps-lean {
          0%   { transform: translateX(0); }
          55%  { transform: translateX(14px); }
          100% { transform: translateX(13px); }
        }
        .dps-target { animation: dps-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dps-target { animation-play-state: running; }
        @keyframes dps-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .dps-second { animation: dps-breath 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dps-second { animation-play-state: running; }
        @keyframes dps-breath {
          0%   { transform: scaleY(1); }
          55%  { transform: scaleY(1.04); }
          100% { transform: scaleY(1.03); }
        }
        .dps-arrow { animation: dps-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .dps-arrow { animation-play-state: running; }
        @keyframes dps-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* doorway frame (two vertical lines) */}
      <line x1="52" y1="30" x2="52" y2="170" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      <line x1="148" y1="30" x2="148" y2="170" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      {/* floor */}
      <line x1="52" y1="170" x2="148" y2="170" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="100" cy="171" rx="30" ry="3" fill="currentColor" opacity={0.08} />
      {/* figure leaning */}
      <g className="dps-torso" style={{ transformOrigin: '100px 130px' }}>
        {/* torso — with chest rise animation */}
        <g className="dps-second" style={{ transformOrigin: '100px 130px' }}>
          <line x1="100" y1="120" x2="100" y2="162" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        </g>
        {/* legs — non-working, de-emphasise */}
        <g opacity={0.18}>
          <line x1="100" y1="162" x2="86" y2="190" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          {/* feet */}
          <line x1="86" y1="190" x2="78" y2="192" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <line x1="100" y1="162" x2="114" y2="190" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <line x1="114" y1="190" x2="122" y2="192" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        </g>
        {/* neck + head */}
        <line x1="100" y1="116" x2="100" y2="106" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="100" cy="95" r="9" fill="currentColor" opacity={0.3} />
        {/* left arm bent, hand on frame */}
        <polyline points="76,124 52,124 52,108" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
        {/* hand on left frame */}
        <circle cx="52" cy="108" r="3" fill="currentColor" opacity={0.3} />
        {/* right arm bent, hand on frame */}
        <polyline points="124,124 148,124 148,108" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
        {/* hand on right frame */}
        <circle cx="148" cy="108" r="3" fill="currentColor" opacity={0.3} />
        {/* pec / front chest glow rides the leaning torso */}
        <g className="dps-target">
          <ellipse cx="100" cy="124" rx="24" ry="12" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arc — forward lean arc above the figure */}
      <path
        d="M 96 78 A 14 10 0 0 1 112 84"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="dps-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="112,84 106,76 116,76" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
