import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-view head; hand group orbits in a small circle over the jaw hinge.
export function JawReleaseMassageFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .jrm-hand { animation: jrm-orbit 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .jrm-hand { animation-play-state: running; }
        @keyframes jrm-orbit {
          from { transform: translate(0px, 0px); }
          to   { transform: translate(6px, -5px); }
        }
        .jrm-target { animation: jrm-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .jrm-target { animation-play-state: running; }
        @keyframes jrm-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="170" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="76" y1="134" x2="72" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head (side view) */}
      <circle cx="100" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* arm raised to face */}
      <line x1="124" y1="134" x2="118" y2="112" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* masseter / jaw glow — small, rides the orbiting hand group */}
      <g className="jrm-hand" style={{ transformOrigin: '114px 114px' }}>
        {/* fingertip dots representing massage contact */}
        <circle cx="110" cy="112" r="3" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="116" cy="110" r="3" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="114" cy="116" r="3" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6" />
        <g className="jrm-target">
          <ellipse cx="112" cy="112" rx="9" ry="7" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
    </FigureFrame>
  )
}
