import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing on one leg; bent-leg group rotates a few degrees further back and returns.
export function StandingQuadStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .sqs-bentleg { animation: sqs-pull 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sqs-bentleg { animation-play-state: running; }
        @keyframes sqs-pull {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-7deg); }
          100% { transform: rotate(-6deg); }
        }
        .sqs-target { animation: sqs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sqs-target { animation-play-state: running; }
        @keyframes sqs-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .sqs-second { animation: sqs-arm 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .sqs-second { animation-play-state: running; }
        @keyframes sqs-arm {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(2px); }
          100% { transform: translateX(2px); }
        }
        .sqs-arrow { animation: sqs-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .sqs-arrow { animation-play-state: running; }
        @keyframes sqs-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="92" cy="173" rx="42" ry="4" fill="currentColor" opacity={0.08} />
      {/* standing leg: thigh + shin (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="100" y1="128" x2="90" y2="172" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot lines */}
        <line x1="90" y1="172" x2="78" y2="172" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* torso */}
      <path d="M 100 128 Q 102 105 100 82" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
      {/* short neck line */}
      <line x1="100" y1="82" x2="100" y2="73" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="64" r="9" fill="currentColor" opacity={0.3} />
      {/* support arm reaching wall — secondary balances 2px */}
      <g className="sqs-second" style={{ transformOrigin: '100px 100px' }}>
        <line x1="100" y1="100" x2="130" y2="92" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="130" cy="92" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* bent-leg group: thigh goes behind, hand-to-ankle strap (equipment) */}
      <g className="sqs-bentleg" style={{ transformOrigin: '100px 128px' }}>
        {/* thigh behind body */}
        <line x1="100" y1="128" x2="116" y2="152" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* shin curled up */}
        <line x1="116" y1="152" x2="108" y2="124" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot lines at pulled heel */}
        <line x1="108" y1="124" x2="100" y2="120" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand-to-ankle (equipment style) */}
        <line x1="108" y1="124" x2="94" y2="108" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" strokeDasharray="4 3" />
        {/* quad glow rides the bent-leg group — front of thigh */}
        <g className="sqs-target">
          <ellipse cx="108" cy="140" rx="9.6" ry="16.8" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arc — back-up arc at pulled heel */}
      <path
        d="M 108 136 A 14 14 0 0 1 120 124"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="sqs-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="120,124 114,118 124,116" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
