import { FigureFrame, type FigureProps } from './FigureFrame'

// Standing, band around back of bent knee anchored to wall; knee group straightens ~15deg against band.
export function TerminalKneeExtensionFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .tke-knee { animation: tke-extend 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tke-knee { animation-play-state: running; }
        @keyframes tke-extend {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(16deg); }
          100% { transform: rotate(15deg); }
        }
        .tke-target { animation: tke-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tke-target { animation-play-state: running; }
        @keyframes tke-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .tke-second { animation: tke-band 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .tke-second { animation-play-state: running; }
        @keyframes tke-band {
          0%   { transform: scaleX(1.0); }
          55%  { transform: scaleX(0.98); }
          100% { transform: scaleX(0.98); }
        }
        .tke-arrow { animation: tke-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .tke-arrow { animation-play-state: running; }
        @keyframes tke-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* wall line */}
      <line x1="170" y1="30" x2="170" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="14" y1="172" x2="186" y2="172" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="100" cy="173" rx="38" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso */}
      <path d="M 100 128 Q 101 105 100 82" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
      {/* short neck line */}
      <line x1="100" y1="82" x2="100" y2="73" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="64" r="9" fill="currentColor" opacity={0.3} />
      {/* supporting leg straight (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="108" y1="128" x2="108" y2="172" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot line */}
        <line x1="108" y1="172" x2="120" y2="172" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* thigh of working leg (fixed) */}
      <line x1="92" y1="128" x2="92" y2="150" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* quad glow just above knee — rides on the fixed thigh which is already the working segment */}
      <g className="tke-target">
        <ellipse cx="92" cy="143" rx="9.6" ry="12" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* band from knee to wall (equipment) — secondary tightens scaleX */}
      <g className="tke-second" style={{ transformOrigin: '92px 150px' }}>
        <line x1="92" y1="150" x2="170" y2="145" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      </g>
      {/* shin/knee group rotates around knee joint */}
      <g className="tke-knee" style={{ transformOrigin: '92px 150px' }}>
        <line x1="92" y1="150" x2="92" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot line */}
        <line x1="92" y1="172" x2="80" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* direction arc — straightening arc at the knee */}
      <path
        d="M 80 158 A 14 12 0 0 1 82 145"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="tke-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="82,145 74,144 78,136" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
