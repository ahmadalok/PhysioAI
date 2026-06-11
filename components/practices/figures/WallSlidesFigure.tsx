import { FigureFrame, type FigureProps } from './FigureFrame'

// Side view against a wall: forearm/upper-arm group slides vertically up the wall.
export function WallSlidesFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ws-arms { animation: ws-slide 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ws-arms { animation-play-state: running; }
        @keyframes ws-slide {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-28px); }
          100% { transform: translateY(-26px); }
        }
        .ws-target { animation: ws-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ws-target { animation-play-state: running; }
        @keyframes ws-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ws-second { animation: ws-head 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ws-second { animation-play-state: running; }
        @keyframes ws-head {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-3px); }
          100% { transform: translateY(-2px); }
        }
        .ws-arrow { animation: ws-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ws-arrow { animation-play-state: running; }
        @keyframes ws-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* wall */}
      <line x1="148" y1="20" x2="148" y2="180" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* floor */}
      <line x1="60" y1="180" x2="180" y2="180" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="94" cy="181" rx="28" ry="3" fill="currentColor" opacity={0.08} />
      {/* body: legs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="94" y1="158" x2="82" y2="180" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* feet */}
        <line x1="82" y1="180" x2="70" y2="180" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="94" y1="158" x2="106" y2="180" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="106" y1="180" x2="118" y2="180" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* torso */}
      <line x1="94" y1="118" x2="94" y2="158" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* neck + head — rises slightly as arms go up */}
      <g className="ws-second" style={{ transformOrigin: '94px 104px' }}>
        <line x1="94" y1="114" x2="94" y2="104" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        <circle cx="94" cy="93" r="9" fill="currentColor" opacity={0.3} />
      </g>
      {/* scapula / lower trap glow — rides static torso position */}
      <g className="ws-target">
        <ellipse cx="104" cy="128" rx="17" ry="11" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* arms slide up the wall; start at elbow ~90deg bend touching wall */}
      <g className="ws-arms" style={{ transformOrigin: '110px 122px' }}>
        {/* upper arm from shoulder to elbow */}
        <line x1="110" y1="122" x2="138" y2="122" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* forearm from elbow up the wall */}
        <line x1="138" y1="122" x2="148" y2="100" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand dot on wall */}
        <circle cx="148" cy="100" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc — upward arc next to the wall */}
      <path
        d="M 158 118 A 10 10 0 0 1 158 98"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ws-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="158,98 152,106 164,106" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
