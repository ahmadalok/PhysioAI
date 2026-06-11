import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on back, one hand on belly; belly arc rises and falls, hand rides along.
export function DiaphragmaticBreathingFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .dbr-belly { animation: dbr-breathe 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dbr-belly { animation-play-state: running; }
        @keyframes dbr-breathe {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(-8px); }
          100% { transform: translateY(-7px); }
        }
        .dbr-target { animation: dbr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dbr-target { animation-play-state: running; }
        @keyframes dbr-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .dbr-second { animation: dbr-chest 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dbr-second { animation-play-state: running; }
        @keyframes dbr-chest {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(-1px); }
          100% { transform: translateY(-1px); }
        }
        .dbr-arrow { animation: dbr-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .dbr-arrow { animation-play-state: running; }
        @keyframes dbr-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="163" rx="56" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso lying flat — upper chest counter-falls subtly as secondary */}
      <g className="dbr-second" style={{ transformOrigin: '96px 148px' }}>
        <line x1="54" y1="148" x2="138" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head */}
        <line x1="138" y1="148" x2="148" y2="140" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="154" cy="132" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* bent knees (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="54" y1="148" x2="38" y2="126" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="38" y1="126" x2="18" y2="148" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot line */}
        <line x1="18" y1="148" x2="14" y2="154" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* belly arc + hand rises on inhale */}
      <g className="dbr-belly" style={{ transformOrigin: '96px 148px' }}>
        {/* belly glow rides the rising arc */}
        <g className="dbr-target">
          <ellipse cx="96" cy="144" rx="26" ry="10" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        {/* belly arc */}
        <path d="M 76,148 Q 96,136 116,148" stroke="currentColor" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.3} />
        {/* hand resting on belly */}
        <line x1="110" y1="148" x2="112" y2="136" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="112" y1="136" x2="120" y2="132" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="120" cy="132" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* other arm resting at side (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="124" y1="148" x2="142" y2="156" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="142" cy="156" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* small rising arc above the belly */}
      <path
        d="M 86 132 A 12 10 0 0 1 106 128"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="dbr-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="106,128 100,122 110,120" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
