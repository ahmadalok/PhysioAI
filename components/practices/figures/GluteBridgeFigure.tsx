import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on the back, knees bent; hips lift from the floor and lower again.
export function GluteBridgeFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .gb-hips { animation: gb-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gb-hips { animation-play-state: running; }
        @keyframes gb-lift {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-26px); }
          100% { transform: translateY(-24px); }
        }
        .gb-target { animation: gb-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gb-target { animation-play-state: running; }
        @keyframes gb-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .gb-second { animation: gb-arms 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gb-second { animation-play-state: running; }
        @keyframes gb-arms {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-4px); }
          100% { transform: translateY(-3px); }
        }
        .gb-arrow { animation: gb-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .gb-arrow { animation-play-state: running; }
        @keyframes gb-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="160" x2="186" y2="160" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="161" rx="50" ry="4" fill="currentColor" opacity={0.08} />
      {/* head */}
      <circle cx="36" cy="150" r="9" fill="currentColor" opacity={0.3} />
      {/* short neck line */}
      <line x1="36" y1="141" x2="40" y2="135" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* arms lying flat (counter-shift subtly during bridge) */}
      <g className="gb-second" style={{ transformOrigin: '46px 152px' }}>
        <line x1="20" y1="155" x2="46" y2="152" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hands */}
        <circle cx="20" cy="155" r="3" fill="currentColor" opacity={0.3} />
      </g>
      <g className="gb-hips" style={{ transformOrigin: '46px 152px' }}>
        <polyline points="46,152 104,150" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
        {/* glute glow rides the lifting hip segment */}
        <g className="gb-target">
          <ellipse cx="75" cy="152" rx="26" ry="11" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* lower leg stays planted — de-emphasise */}
      <g opacity={0.18}>
        <polyline points="104,150 132,118 142,158" stroke="currentColor" strokeWidth={11} fill="none" strokeLinecap="round" />
        {/* foot lines */}
        <line x1="142" y1="158" x2="154" y2="160" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* direction arc — upward arc near hips */}
      <path
        d="M 72 142 A 16 16 0 0 1 88 130"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="gb-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="88,130 82,126 92,124" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
