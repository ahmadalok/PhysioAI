import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view all-fours: opposite arm and leg groups rotate from tucked to fully extended.
export function BirdDogFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .bd-arm { animation: bd-arm-ext 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .bd-leg { animation: bd-leg-ext 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bd-arm { animation-play-state: running; }
        .playing .bd-leg { animation-play-state: running; }
        @keyframes bd-arm-ext {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-40deg); }
          100% { transform: rotate(-38deg); }
        }
        @keyframes bd-leg-ext {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(40deg); }
          100% { transform: rotate(38deg); }
        }
        .bd-target { animation: bd-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bd-target { animation-play-state: running; }
        @keyframes bd-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .bd-second { animation: bd-head 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bd-second { animation-play-state: running; }
        @keyframes bd-head {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-5deg); }
          100% { transform: rotate(-4deg); }
        }
        .bd-arrow { animation: bd-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .bd-arrow { animation-play-state: running; }
        @keyframes bd-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="158" x2="186" y2="158" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="100" cy="159" rx="54" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso */}
      <line x1="66" y1="116" x2="134" y2="116" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* lower back / core glow — anchored to static torso midpoint */}
      <g className="bd-target">
        <ellipse cx="100" cy="116" rx="26" ry="11" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* supporting arm (back) — planted limb, de-emphasise */}
      <g opacity={0.18}>
        <line x1="66" y1="116" x2="66" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand */}
        <circle cx="66" cy="158" r="3" fill="currentColor" />
      </g>
      {/* supporting leg (front) — planted limb, de-emphasise */}
      <g opacity={0.18}>
        <line x1="134" y1="116" x2="134" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot */}
        <line x1="134" y1="158" x2="148" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* neck + head — tilts slightly with extension */}
      <g className="bd-second" style={{ transformOrigin: '66px 116px' }}>
        <line x1="66" y1="116" x2="50" y2="104" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="42" cy="96" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* extending arm (left/front) rotates around shoulder */}
      <g className="bd-arm" style={{ transformOrigin: '66px 116px' }}>
        <line x1="66" y1="116" x2="34" y2="116" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand */}
        <circle cx="34" cy="116" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* extending leg (right/back) rotates around hip */}
      <g className="bd-leg" style={{ transformOrigin: '134px 116px' }}>
        <line x1="134" y1="116" x2="166" y2="116" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot */}
        <line x1="166" y1="116" x2="174" y2="112" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* direction arc — arm extending forward */}
      <path
        d="M 28 108 A 12 10 0 0 0 18 116"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="bd-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="18,116 22,106 28,118" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
