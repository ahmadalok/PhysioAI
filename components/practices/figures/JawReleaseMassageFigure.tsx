import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view head; hand group orbits in a small circle over the jaw hinge.
export function JawReleaseMassageFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .jrm-hand { animation: jrm-orbit 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .jrm-hand { animation-play-state: running; }
        @keyframes jrm-orbit {
          0%   { transform: translate(0px, 0px); }
          55%  { transform: translate(6px, -5px); }
          100% { transform: translate(5px, -4px); }
        }
        .jrm-target { animation: jrm-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .jrm-target { animation-play-state: running; }
        @keyframes jrm-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .jrm-second { animation: jrm-tilt 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .jrm-second { animation-play-state: running; }
        @keyframes jrm-tilt {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-3deg); }
          100% { transform: rotate(-2deg); }
        }
        .jrm-arrow { animation: jrm-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .jrm-arrow { animation-play-state: running; }
        @keyframes jrm-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="170" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* left arm — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="76" y1="134" x2="72" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand */}
        <circle cx="72" cy="168" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* short neck line */}
      <line x1="100" y1="130" x2="100" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* head + subtle tilt (secondary) */}
      <g className="jrm-second" style={{ transformOrigin: '100px 118px' }}>
        <circle cx="100" cy="107" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* arm raised to face */}
      <line x1="124" y1="134" x2="118" y2="112" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* masseter / jaw glow — small, rides the orbiting hand group */}
      <g className="jrm-hand" style={{ transformOrigin: '114px 114px' }}>
        {/* fingertip dots representing massage contact */}
        <circle cx="110" cy="112" r="3" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="116" cy="110" r="3" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="114" cy="116" r="3" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <g className="jrm-target">
          <ellipse cx="112" cy="112" rx="10.8" ry="8.4" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arc — small circular arc at the jaw */}
      <path
        d="M 106 106 A 10 10 0 0 1 118 104"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="jrm-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="118,104 116,98 122,108" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
