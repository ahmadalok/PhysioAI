import { FigureFrame, type FigureProps } from './FigureFrame'

// Seated on foam roller, hands behind for support; pelvis/torso slides a few px back and forth.
export function GluteFoamRollFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .gfr-body { animation: gfr-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gfr-body { animation-play-state: running; }
        @keyframes gfr-slide {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(9px); }
          100% { transform: translateX(8px); }
        }
        .gfr-target { animation: gfr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gfr-target { animation-play-state: running; }
        @keyframes gfr-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .gfr-second { animation: gfr-arms 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gfr-second { animation-play-state: running; }
        @keyframes gfr-arms {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(2px); }
          100% { transform: translateX(2px); }
        }
        .gfr-arrow { animation: gfr-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .gfr-arrow { animation-play-state: running; }
        @keyframes gfr-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="100" cy="169" rx="52" ry="4" fill="currentColor" opacity={0.08} />
      {/* foam roller (equipment) on floor */}
      <circle cx="100" cy="156" r="12" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
      {/* pelvis + torso + head + arms slide over roller */}
      <g className="gfr-body" style={{ transformOrigin: '100px 144px' }}>
        {/* glute glow over the roller, rides the sliding body */}
        <g className="gfr-target">
          <ellipse cx="100" cy="144" rx="22" ry="10" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        {/* seated torso leaning back slightly */}
        <line x1="100" y1="144" x2="100" y2="100" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head */}
        <line x1="100" y1="100" x2="100" y2="90" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="100" cy="81" r="9" fill="currentColor" opacity={0.3} />
        {/* support arms — shift 2px as secondary */}
        <g className="gfr-second" style={{ transformOrigin: '100px 120px' }}>
          {/* left hand behind on floor for support — de-emphasise */}
          <g opacity={0.18}>
            <line x1="100" y1="120" x2="122" y2="138" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
            <line x1="122" y1="138" x2="136" y2="156" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
            {/* hand circle */}
            <circle cx="136" cy="156" r="3" fill="currentColor" opacity={0.3} />
          </g>
          {/* right hand behind on floor for support — de-emphasise */}
          <g opacity={0.18}>
            <line x1="100" y1="120" x2="78" y2="138" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
            <line x1="78" y1="138" x2="64" y2="156" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
            {/* hand circle */}
            <circle cx="64" cy="156" r="3" fill="currentColor" opacity={0.3} />
          </g>
        </g>
        {/* bent legs / feet on floor — de-emphasise */}
        <g opacity={0.18}>
          <line x1="100" y1="144" x2="76" y2="126" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <line x1="76" y1="126" x2="56" y2="148" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          {/* foot line */}
          <line x1="56" y1="148" x2="46" y2="154" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <line x1="100" y1="144" x2="124" y2="126" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          <line x1="124" y1="126" x2="144" y2="148" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
          {/* foot line */}
          <line x1="144" y1="148" x2="154" y2="154" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        </g>
      </g>
      {/* back-and-forth arc above the roller */}
      <path
        d="M 88 136 A 14 10 0 0 0 112 136"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="gfr-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="112,136 106,128 116,126" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
