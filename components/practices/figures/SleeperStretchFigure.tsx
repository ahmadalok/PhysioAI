import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-lying; bottom arm at 90deg, top hand presses bottom forearm down ~25deg around the elbow.
export function SleeperStretchFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ss-forearm { animation: ss-press 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ss-forearm { animation-play-state: running; }
        @keyframes ss-press { from { transform: rotate(0deg); } to { transform: rotate(25deg); } }
      `}</style>
      {/* floor / surface line */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso lying on side */}
      <line x1="50" y1="150" x2="140" y2="150" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head + neck */}
      <line x1="140" y1="150" x2="152" y2="142" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="158" cy="134" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* legs bent slightly */}
      <line x1="50" y1="150" x2="34" y2="162" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="50" y1="150" x2="38" y2="158" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* bottom upper arm pointing up from shoulder */}
      <line x1="110" y1="150" x2="110" y2="118" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* bottom forearm — rotates down around elbow */}
      <g className="ss-forearm" style={{ transformOrigin: '110px 118px' }}>
        <line x1="110" y1="118" x2="140" y2="118" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* top arm pressing down on bottom forearm */}
      <line x1="90" y1="144" x2="120" y2="116" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </FigureFrame>
  )
}
