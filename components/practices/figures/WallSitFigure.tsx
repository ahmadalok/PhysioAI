import { FigureFrame, type FigureProps } from './FigureFrame'

// Back against wall, hips/knees at 90deg; torso group slides down a few px and holds.
export function WallSitFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wsit-body { animation: wsit-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wsit-body { animation-play-state: running; }
        @keyframes wsit-slide {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(5px); }
          100% { transform: translateY(4px); }
        }
        .wsit-target { animation: wsit-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wsit-target { animation-play-state: running; }
        @keyframes wsit-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .wsit-second { animation: wsit-arms 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wsit-second { animation-play-state: running; }
        @keyframes wsit-arms {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(1px); }
          100% { transform: translateY(1px); }
        }
        .wsit-arrow { animation: wsit-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .wsit-arrow { animation-play-state: running; }
        @keyframes wsit-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* wall */}
      <line x1="160" y1="30" x2="160" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="74" cy="173" rx="42" ry="4" fill="currentColor" opacity={0.08} />
      {/* shins fixed on floor */}
      <line x1="60" y1="132" x2="60" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <line x1="88" y1="132" x2="88" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* feet on floor (fixed) */}
      <line x1="50" y1="172" x2="70" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <line x1="78" y1="172" x2="98" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* body group slides down slightly */}
      <g className="wsit-body" style={{ transformOrigin: '100px 132px' }}>
        {/* thighs horizontal */}
        <line x1="60" y1="132" x2="160" y2="132" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* torso upright against wall */}
        <path d="M 160 132 Q 161 107 160 82" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
        {/* short neck line */}
        <line x1="160" y1="82" x2="156" y2="73" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* head */}
        <circle cx="150" cy="65" r="9" fill="currentColor" opacity={0.3} />
        {/* quad glow — front of both thighs, rides the sliding body group */}
        <g className="wsit-target">
          <ellipse cx="90" cy="132" rx="28.8" ry="9.6" fill="#e11d48" opacity={0.8} stroke="none" />
          <ellipse cx="130" cy="132" rx="24" ry="9.6" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* arms resting on thighs — secondary steady 1px */}
      <g className="wsit-second" style={{ transformOrigin: '152px 100px' }}>
        <line x1="152" y1="100" x2="128" y2="120" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="152" y1="100" x2="140" y2="124" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circles */}
        <circle cx="128" cy="120" r="3" fill="currentColor" opacity={0.3} />
        <circle cx="140" cy="124" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc — small down arc at the hips */}
      <path
        d="M 148 132 A 12 10 0 0 1 154 142"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="wsit-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="154,142 146,142 150,150" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
