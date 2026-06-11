import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-lying; bottom arm at 90deg, top hand presses bottom forearm down ~25deg around the elbow.
export function SleeperStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ss-forearm { animation: ss-press 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ss-forearm { animation-play-state: running; }
        @keyframes ss-press {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(25deg); }
          100% { transform: rotate(23deg); }
        }
        .ss-target { animation: ss-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ss-target { animation-play-state: running; }
        @keyframes ss-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ss-second { animation: ss-settle 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ss-second { animation-play-state: running; }
        @keyframes ss-settle {
          0%   { transform: translateY(0px); }
          55%  { transform: translateY(3px); }
          100% { transform: translateY(2px); }
        }
        .ss-arrow { animation: ss-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ss-arrow { animation-play-state: running; }
        @keyframes ss-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor / surface line */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="95" cy="163" rx="56" ry="4" fill="currentColor" opacity={0.08} />
      {/* torso lying on side */}
      <line x1="50" y1="150" x2="140" y2="150" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* short neck + head */}
      <line x1="140" y1="150" x2="150" y2="142" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <circle cx="158" cy="134" r="9" fill="currentColor" opacity={0.3} />
      {/* legs bent slightly — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="50" y1="150" x2="34" y2="162" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="50" y1="150" x2="38" y2="158" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* foot lines */}
        <line x1="34" y1="162" x2="24" y2="160" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* bottom upper arm pointing up from shoulder */}
      <line x1="110" y1="150" x2="110" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* posterior shoulder glow — back of the bottom shoulder, anchored static */}
      <g className="ss-target">
        <ellipse cx="110" cy="143" rx="12" ry="9.6" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* bottom forearm — rotates down around elbow */}
      <g className="ss-forearm" style={{ transformOrigin: '110px 118px' }}>
        <line x1="110" y1="118" x2="140" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle */}
        <circle cx="140" cy="118" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* top arm pressing down — top shoulder settles as press deepens */}
      <g className="ss-second" style={{ transformOrigin: '90px 144px' }}>
        <line x1="90" y1="144" x2="120" y2="116" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand pressing */}
        <circle cx="120" cy="116" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* direction arc at the pressed forearm */}
      <path
        d="M 128 112 A 14 12 0 0 1 138 124"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ss-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="138,124 130,122 136,132" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
