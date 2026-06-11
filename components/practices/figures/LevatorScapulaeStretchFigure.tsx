import { FigureFrame, type FigureProps } from './FigureFrame'

// Seated; head group rotates down-and-toward-armpit (~25deg) with hand resting on head.
export function LevatorScapulaeStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .lss-head { animation: lss-tilt 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .lss-head { animation-play-state: running; }
        @keyframes lss-tilt { from { transform: rotate(0deg); } to { transform: rotate(-25deg); } }
        .lss-target { animation: lss-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .lss-target { animation-play-state: running; }
        @keyframes lss-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor / seat line */}
      <line x1="60" y1="180" x2="140" y2="180" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="170" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm hangs down — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="76" y1="134" x2="72" y2="166" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* right arm raised to rest hand on head */}
      <line x1="124" y1="134" x2="114" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* levator scapulae glow — side/back of neck toward shoulder blade, anchored to static neck */}
      <g className="lss-target">
        <ellipse cx="100" cy="123" rx="10" ry="6" fill="currentColor" opacity={0.18} stroke="none" />
        <ellipse cx="112" cy="130" rx="10" ry="6" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* head group tilts diagonally down-toward-armpit around neck base */}
      <g className="lss-head" style={{ transformOrigin: '100px 116px' }}>
        <circle cx="100" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      </g>
    </FigureFrame>
  )
}
