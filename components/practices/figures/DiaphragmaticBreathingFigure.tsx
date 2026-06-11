import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on back, one hand on belly; belly arc rises and falls, hand rides along.
export function DiaphragmaticBreathingFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .dbr-belly { animation: dbr-breathe 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dbr-belly { animation-play-state: running; }
        @keyframes dbr-breathe { from { transform: translateY(0); } to { transform: translateY(-7px); } }
        .dbr-target { animation: dbr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .dbr-target { animation-play-state: running; }
        @keyframes dbr-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso lying flat */}
      <line x1="54" y1="148" x2="138" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head + neck */}
      <line x1="138" y1="148" x2="148" y2="140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="154" cy="132" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* bent knees (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="54" y1="148" x2="38" y2="126" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="38" y1="126" x2="18" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* belly arc + hand rises on inhale */}
      <g className="dbr-belly" style={{ transformOrigin: '96px 148px' }}>
        {/* belly glow rides the rising arc */}
        <g className="dbr-target">
          <ellipse cx="96" cy="144" rx="22" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
        {/* belly arc */}
        <path d="M 76,148 Q 96,136 116,148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* hand resting on belly */}
        <line x1="110" y1="148" x2="112" y2="136" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="112" y1="136" x2="120" y2="132" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* other arm resting at side (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="124" y1="148" x2="142" y2="156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
