import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view; palm presses against forehead — arm group pushes (2-3px translateX) while head stays still.
export function NeckIsometricsFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ni-arm { animation: ni-push 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ni-arm { animation-play-state: running; }
        @keyframes ni-push {
          0%   { transform: translateX(0); }
          55%  { transform: translateX(-3px); }
          100% { transform: translateX(-2px); }
        }
        .ni-target { animation: ni-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ni-target { animation-play-state: running; }
        @keyframes ni-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ni-second { animation: ni-tremble 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ni-second { animation-play-state: running; }
        @keyframes ni-tremble {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(1px); }
          100% { transform: translateX(0px); }
        }
        .ni-arrow { animation: ni-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ni-arrow { animation-play-state: running; }
        @keyframes ni-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* resting left arm — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="76" y1="134" x2="70" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand */}
        <circle cx="70" cy="168" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* short neck line */}
      <line x1="100" y1="130" x2="100" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* front + side of neck glow — anchored to static neck */}
      <g className="ni-target">
        <ellipse cx="100" cy="122" rx="9.6" ry="7.2" fill="#e11d48" opacity={0.8} stroke="none" />
        <ellipse cx="107" cy="120" rx="8.4" ry="6" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* head stays still (not animated) */}
      <circle cx="100" cy="107" r="9" fill="currentColor" opacity={0.3} />
      {/* right arm raised, palm pressing forehead — animates the push */}
      <g className="ni-arm" style={{ transformOrigin: '124px 134px' }}>
        <line x1="124" y1="134" x2="116" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* palm flat against forehead */}
        <line x1="112" y1="108" x2="120" y2="108" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        {/* hand circle */}
        <circle cx="116" cy="110" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* secondary: upper arm steadies / micro-tremble */}
      <g className="ni-second" style={{ transformOrigin: '124px 134px' }}>
        <line x1="124" y1="134" x2="130" y2="142" stroke="currentColor" strokeWidth="2" opacity={0.2} strokeLinecap="round" />
      </g>
      {/* direction arrow — short push arrow at forehead */}
      <path
        d="M 118 98 A 10 8 0 0 0 106 100"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ni-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="106,100 104,94 112,98" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
