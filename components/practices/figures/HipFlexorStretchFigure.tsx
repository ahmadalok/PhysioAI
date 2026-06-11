import { FigureFrame, type FigureProps } from './FigureFrame'

// Half-kneeling lunge; pelvis/torso group shifts forward (~10px) over the front foot.
export function HipFlexorStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .hfs-upper { animation: hfs-shift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .hfs-upper { animation-play-state: running; }
        @keyframes hfs-shift {
          0%   { transform: translateX(0px); }
          55%  { transform: translateX(11px); }
          100% { transform: translateX(10px); }
        }
        .hfs-target { animation: hfs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .hfs-target { animation-play-state: running; }
        @keyframes hfs-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .hfs-second { animation: hfs-knee 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .hfs-second { animation-play-state: running; }
        @keyframes hfs-knee {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(-1px); }
          100% { transform: translateY(-1px); }
        }
        .hfs-arrow { animation: hfs-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .hfs-arrow { animation-play-state: running; }
        @keyframes hfs-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="168" x2="186" y2="168" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="104" cy="169" rx="52" ry="4" fill="currentColor" opacity={0.08} />
      {/* back shin/knee on floor (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="68" y1="130" x2="68" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot line */}
        <line x1="68" y1="168" x2="56" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* front foot flat on floor (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="140" y1="168" x2="156" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* front shin (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="140" y1="130" x2="140" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* trail-leg knee settles subtly as secondary */}
      <g className="hfs-second" style={{ transformOrigin: '68px 168px' }}>
        {/* invisible — drives transform origin for the knee point, visual handled above */}
      </g>
      {/* pelvis + torso + head shifts forward */}
      <g className="hfs-upper" style={{ transformOrigin: '100px 130px' }}>
        {/* front-of-hip glow rides the shifting pelvis */}
        <g className="hfs-target">
          <ellipse cx="84" cy="130" rx="22" ry="11" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
        {/* thigh back leg */}
        <line x1="68" y1="130" x2="100" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* thigh front leg */}
        <line x1="100" y1="130" x2="140" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* torso upright */}
        <line x1="100" y1="130" x2="100" y2="90" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* neck + head */}
        <line x1="100" y1="90" x2="100" y2="80" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="100" cy="71" r="9" fill="currentColor" opacity={0.3} />
        {/* arms */}
        <line x1="100" y1="98" x2="118" y2="112" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="100" y1="98" x2="82" y2="112" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circles */}
        <circle cx="118" cy="112" r="3" fill="currentColor" opacity={0.3} />
        <circle cx="82" cy="112" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* forward arc at the pelvis */}
      <path
        d="M 92 122 A 14 12 0 0 1 108 116"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="hfs-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="108,116 104,108 114,110" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
