import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on back, straight leg up; leg group rotates ~12deg further toward the head.
export function StrapHamstringStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .shs-leg { animation: shs-raise 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .shs-leg { animation-play-state: running; }
        @keyframes shs-raise {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-13deg); }
          100% { transform: rotate(-12deg); }
        }
        .shs-target { animation: shs-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .shs-target { animation-play-state: running; }
        @keyframes shs-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .shs-second { animation: shs-strap 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .shs-second { animation-play-state: running; }
        @keyframes shs-strap {
          0%   { transform: scaleX(1.0) translateY(0px); }
          55%  { transform: scaleX(0.97) translateY(-1px); }
          100% { transform: scaleX(0.97) translateY(-1px); }
        }
        .shs-arrow { animation: shs-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .shs-arrow { animation-play-state: running; }
        @keyframes shs-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="154" x2="186" y2="154" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="90" cy="155" rx="58" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso lying flat */}
      <path d="M 54 148 Q 95 146 136 148" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
      {/* short neck line */}
      <line x1="136" y1="148" x2="142" y2="142" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* head */}
      <circle cx="148" cy="134" r="9" fill="currentColor" opacity={0.3} />
      {/* bottom leg flat on floor (fixed) — de-emphasise */}
      <g opacity={0.18}>
        <line x1="54" y1="148" x2="14" y2="154" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot line */}
        <line x1="14" y1="154" x2="8" y2="148" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* raised leg group pivots at hip */}
      <g className="shs-leg" style={{ transformOrigin: '54px 148px' }}>
        {/* straight leg up */}
        <line x1="54" y1="148" x2="46" y2="100" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* foot lines at raised foot */}
        <line x1="46" y1="100" x2="38" y2="96" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hamstring glow rides the raised-leg group — back of thigh */}
        <g className="shs-target">
          <ellipse cx="50" cy="124" rx="8.4" ry="19.2" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* strap over foot — secondary subtly tightens */}
      <g className="shs-second" style={{ transformOrigin: '78px 100px' }}>
        <line x1="46" y1="100" x2="90" y2="90" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        <line x1="90" y1="90" x2="110" y2="110" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      </g>
      {/* arms holding strap ends */}
      <line x1="90" y1="148" x2="110" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* hand circle */}
      <circle cx="110" cy="110" r="3" fill="currentColor" opacity={0.3} />
      {/* direction arc — toward-head arc at the raised foot */}
      <path
        d="M 52 110 A 14 12 0 0 1 40 100"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="shs-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="40,100 36,108 30,100" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
