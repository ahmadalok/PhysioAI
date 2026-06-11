import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view; palm presses against forehead — arm group pushes (2-3px translateX) while head stays still.
export function NeckIsometricsFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ni-arm { animation: ni-push 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ni-arm { animation-play-state: running; }
        @keyframes ni-push { from { transform: translateX(0); } to { transform: translateX(-3px); } }
        .ni-target { animation: ni-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ni-target { animation-play-state: running; }
        @keyframes ni-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* resting left arm — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="76" y1="134" x2="70" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* front + side of neck glow — anchored to static neck */}
      <g className="ni-target">
        <ellipse cx="100" cy="122" rx="8" ry="6" fill="currentColor" opacity={0.18} stroke="none" />
        <ellipse cx="107" cy="120" rx="7" ry="5" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* head stays still (not animated) */}
      <circle cx="100" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* right arm raised, palm pressing forehead — animates the push */}
      <g className="ni-arm" style={{ transformOrigin: '124px 134px' }}>
        <line x1="124" y1="134" x2="116" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* palm flat against forehead */}
        <line x1="112" y1="108" x2="120" y2="108" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>
    </FigureFrame>
  )
}
