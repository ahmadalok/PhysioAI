import { FigureFrame, type FigureProps } from './FigureFrame'

// Seated; head group rotates down-and-toward-armpit (~25deg) with hand resting on head.
export function LevatorScapulaeStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .lss-head { animation: lss-tilt 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .lss-head { animation-play-state: running; }
        @keyframes lss-tilt {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-25deg); }
          100% { transform: rotate(-23deg); }
        }
        .lss-target { animation: lss-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .lss-target { animation-play-state: running; }
        @keyframes lss-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .lss-second { animation: lss-arm 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .lss-second { animation-play-state: running; }
        @keyframes lss-arm {
          0%   { transform: translateY(0px) rotate(0deg); }
          55%  { transform: translateY(-3px) rotate(-4deg); }
          100% { transform: translateY(-2px) rotate(-3deg); }
        }
        .lss-arrow { animation: lss-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .lss-arrow { animation-play-state: running; }
        @keyframes lss-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor / seat line */}
      <line x1="60" y1="180" x2="140" y2="180" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow under seated pose */}
      <ellipse cx="100" cy="181" rx="38" ry="3" fill="currentColor" opacity={0.08} />
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="170" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* left arm hangs down — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="76" y1="134" x2="72" y2="166" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand */}
        <circle cx="72" cy="166" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* right arm raised to rest hand on head — settles slightly as head descends */}
      <g className="lss-second" style={{ transformOrigin: '124px 134px' }}>
        <line x1="124" y1="134" x2="114" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand resting on head */}
        <circle cx="114" cy="110" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* short neck line */}
      <line x1="100" y1="130" x2="100" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* levator scapulae glow — side/back of neck toward shoulder blade */}
      <g className="lss-target">
        <ellipse cx="100" cy="123" rx="12" ry="7.2" fill="#e11d48" opacity={0.8} stroke="none" />
        <ellipse cx="112" cy="130" rx="12" ry="7.2" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* head group tilts diagonally down-toward-armpit around neck base */}
      <g className="lss-head" style={{ transformOrigin: '100px 118px' }}>
        <circle cx="100" cy="107" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc — down-diagonal at the head */}
      <path
        d="M 96 96 A 14 14 0 0 1 84 108"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="lss-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="84,108 78,102 90,100" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
