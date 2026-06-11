import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing front view: head group tilts sideways ~20deg around neck base; opposite arm reaches down.
export function UpperTrapStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .uts-head { animation: uts-tilt 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .uts-head { animation-play-state: running; }
        @keyframes uts-tilt {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(20deg); }
          100% { transform: rotate(18deg); }
        }
        .uts-target { animation: uts-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .uts-target { animation-play-state: running; }
        @keyframes uts-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .uts-second { animation: uts-arm 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .uts-second { animation-play-state: running; }
        @keyframes uts-arm {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(5px); }
          100% { transform: translateY(4px); }
        }
        .uts-arrow { animation: uts-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .uts-arrow { animation-play-state: running; }
        @keyframes uts-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* feet */}
        <line x1="86" y1="196" x2="78" y2="198" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="114" y1="196" x2="122" y2="198" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* left arm (reaches down — actively pulling) */}
      <g className="uts-second" style={{ transformOrigin: '78px 134px' }}>
        <line x1="78" y1="134" x2="70" y2="170" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand */}
        <circle cx="70" cy="170" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* right arm (raised to head) */}
      <line x1="122" y1="134" x2="112" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* hand on top of head */}
      <circle cx="112" cy="110" r="3" fill="currentColor" opacity={0.3} />
      {/* shoulders */}
      <line x1="78" y1="134" x2="122" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* neck */}
      <line x1="100" y1="130" x2="100" y2="116" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* upper trap glow — side of neck/upper shoulder being stretched */}
      <g className="uts-target">
        <ellipse cx="88" cy="124" rx="17" ry="10" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* head group tilts around neck base */}
      <g className="uts-head" style={{ transformOrigin: '100px 116px' }}>
        <circle cx="100" cy="105" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc — tilting arc above and right of head */}
      <path
        d="M 106 96 A 12 12 0 0 1 118 104"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="uts-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="118,104 110,100 116,112" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
