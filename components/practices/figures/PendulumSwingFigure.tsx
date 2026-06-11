import { FigureFrame, type FigureProps } from './FigureFrame'

// Bent-over side view, supporting hand on table; hanging arm group swings -12..12deg around the shoulder.
export function PendulumSwingFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ps-arm { animation: ps-swing 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ps-arm { animation-play-state: running; }
        @keyframes ps-swing {
          0%   { transform: rotate(-12deg); }
          55%  { transform: rotate(12deg); }
          100% { transform: rotate(11deg); }
        }
        .ps-target { animation: ps-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ps-target { animation-play-state: running; }
        @keyframes ps-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ps-second { animation: ps-sway 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ps-second { animation-play-state: running; }
        @keyframes ps-sway {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(2px); }
          100% { transform: translateX(1px); }
        }
        .ps-arrow { animation: ps-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ps-arrow { animation-play-state: running; }
        @keyframes ps-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* table */}
      <line x1="14" y1="110" x2="100" y2="110" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="188" x2="186" y2="188" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="130" cy="189" rx="36" ry="3" fill="currentColor" opacity={0.08} />
      {/* torso bent horizontal — sways subtly */}
      <g className="ps-second" style={{ transformOrigin: '95px 115px' }}>
        <line x1="60" y1="110" x2="130" y2="120" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head (side) */}
        <line x1="60" y1="110" x2="48" y2="102" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="40" cy="94" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="130" y1="120" x2="118" y2="188" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="130" y1="120" x2="142" y2="188" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot lines */}
        <line x1="118" y1="188" x2="108" y2="190" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="142" y1="188" x2="152" y2="190" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* supporting arm on table — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="60" y1="110" x2="38" y2="110" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand on table */}
        <circle cx="38" cy="110" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* shoulder joint glow — static, at the hanging arm's pivot point */}
      <g className="ps-target">
        <ellipse cx="110" cy="118" rx="12" ry="12" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* hanging arm swings around shoulder */}
      <g className="ps-arm" style={{ transformOrigin: '110px 118px' }}>
        <line x1="110" y1="118" x2="110" y2="158" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle at bottom */}
        <circle cx="110" cy="158" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc under the hanging hand */}
      <path
        d="M 100 162 A 12 8 0 0 0 120 162"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ps-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="120,162 114,156 122,155" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
