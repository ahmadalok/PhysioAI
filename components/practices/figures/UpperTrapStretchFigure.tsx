import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing front view: head group tilts sideways ~20deg around neck base; opposite arm reaches down.
export function UpperTrapStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .uts-head { animation: uts-tilt 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .uts-head { animation-play-state: running; }
        @keyframes uts-tilt { from { transform: rotate(0deg); } to { transform: rotate(20deg); } }
        .uts-target { animation: uts-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .uts-target { animation-play-state: running; }
        @keyframes uts-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.45}>
        <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* left arm (reaches down, anchored — support/pull limb, working context) */}
      <line x1="78" y1="134" x2="70" y2="170" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* right arm (raised to head) */}
      <line x1="122" y1="134" x2="112" y2="110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* shoulders */}
      <line x1="78" y1="134" x2="122" y2="134" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* upper trap glow — side of neck/upper shoulder being stretched */}
      <g className="uts-target">
        <ellipse cx="88" cy="124" rx="14" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
      </g>
      {/* head group tilts around neck base */}
      <g className="uts-head" style={{ transformOrigin: '100px 116px' }}>
        <circle cx="100" cy="105" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      </g>
    </FigureFrame>
  )
}
