import { FigureFrame, type FigureProps } from './FigureFrame'

// Hands on wall, back leg straight heel down; hips group shifts forward ~8px deepening the calf stretch.
export function WallCalfStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .wcs-hips { animation: wcs-lean 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wcs-hips { animation-play-state: running; }
        @keyframes wcs-lean {
          0%   { transform: translateX(0); }
          55%  { transform: translateX(9px); }
          100% { transform: translateX(8px); }
        }
        .wcs-target { animation: wcs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wcs-target { animation-play-state: running; }
        @keyframes wcs-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .wcs-second { animation: wcs-knee 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .wcs-second { animation-play-state: running; }
        @keyframes wcs-knee {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(1deg); }
          100% { transform: rotate(1deg); }
        }
        .wcs-arrow { animation: wcs-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .wcs-arrow { animation-play-state: running; }
        @keyframes wcs-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* wall */}
      <line x1="154" y1="30" x2="154" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="72" cy="173" rx="46" ry="4" fill="currentColor" opacity={0.08} />
      {/* back foot heel on floor (fixed) */}
      <line x1="28" y1="172" x2="48" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* back shin + leg straight (fixed) — calf glow is static on the back leg */}
      <line x1="38" y1="172" x2="90" y2="148" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* calf glow — static on the straight back leg, midpoint of the shin */}
      <g className="wcs-target">
        <ellipse cx="58" cy="164" rx="10.8" ry="16.8" fill="#e11d48" opacity={0.8} stroke="none" transform="rotate(-25 58 164)" />
      </g>
      {/* hips + torso + front leg + arms group shifts forward */}
      <g className="wcs-hips" style={{ transformOrigin: '90px 148px' }}>
        {/* front shin vertical — secondary knee bends 1deg deeper */}
        <g className="wcs-second" style={{ transformOrigin: '106px 148px' }}>
          <line x1="106" y1="148" x2="106" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
          {/* front foot */}
          <line x1="96" y1="172" x2="116" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        </g>
        {/* torso leaning forward */}
        <path d="M 90 148 Q 105 128 120 108" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
        {/* short neck line */}
        <line x1="120" y1="108" x2="126" y2="98" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* head */}
        <circle cx="130" cy="90" r="9" fill="currentColor" opacity={0.3} />
        {/* arms on wall */}
        <line x1="114" y1="118" x2="154" y2="108" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <line x1="114" y1="118" x2="154" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circles on wall */}
        <circle cx="154" cy="108" r="3" fill="currentColor" opacity={0.3} />
        <circle cx="154" cy="118" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc — forward arc at the hips */}
      <path
        d="M 90 160 A 14 12 0 0 1 102 152"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="wcs-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="102,152 96,144 106,144" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
