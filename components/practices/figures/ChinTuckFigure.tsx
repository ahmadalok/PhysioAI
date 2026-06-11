import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view: head and neck; head group glides horizontally backward keeping level.
export function ChinTuckFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ct-head { animation: ct-glide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ct-head { animation-play-state: running; }
        @keyframes ct-glide {
          0%   { transform: translateX(0); }
          55%  { transform: translateX(-10px); }
          100% { transform: translateX(-9px); }
        }
        .ct-target { animation: ct-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ct-target { animation-play-state: running; }
        @keyframes ct-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ct-second { animation: ct-chest 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ct-second { animation-play-state: running; }
        @keyframes ct-chest {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-3px); }
          100% { transform: translateY(-2px); }
        }
        .ct-arrow { animation: ct-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ct-arrow { animation-play-state: running; }
        @keyframes ct-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="170" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* shoulders — chest rises slightly */}
      <g className="ct-second" style={{ transformOrigin: '100px 134px' }}>
        <line x1="74" y1="134" x2="126" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="114" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* head group: neck-top + head circle */}
      <g className="ct-head" style={{ transformOrigin: '100px 114px' }}>
        <circle cx="100" cy="103" r="9" fill="currentColor" opacity={0.3} />
        {/* deep front neck glow rides the gliding head */}
        <g className="ct-target">
          <ellipse cx="100" cy="113" rx="12" ry="8" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arrow: horizontal arc pointing backward (left) above head */}
      <path
        d="M 112 92 A 14 10 0 0 0 90 88"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ct-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="90,88 96,82 94,92" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
