import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying, one knee bent; head+shoulders group lifts slightly (~8px) keeping lower back flat.
export function McGillCurlUpFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .mcu-upper { animation: mcu-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .mcu-upper { animation-play-state: running; }
        @keyframes mcu-lift { from { transform: translateY(0); } to { transform: translateY(-8px); } }
        .mcu-target { animation: mcu-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .mcu-target { animation-play-state: running; }
        @keyframes mcu-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* lower torso / pelvis (fixed flat on floor) */}
      <line x1="100" y1="154" x2="66" y2="154" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* straight leg (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="66" y1="154" x2="20" y2="154" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* bent knee leg (fixed) — de-emphasise */}
      <g opacity={0.45}>
        <line x1="100" y1="154" x2="118" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="118" y1="130" x2="146" y2="154" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* head + shoulders group lifts upward */}
      <g className="mcu-upper" style={{ transformOrigin: '100px 154px' }}>
        {/* upper abdomen/core glow rides the lifting segment */}
        <g className="mcu-target">
          <ellipse cx="117" cy="154" rx="20" ry="8" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
        {/* upper torso */}
        <line x1="100" y1="154" x2="134" y2="154" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        {/* neck + head */}
        <line x1="134" y1="154" x2="146" y2="146" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="152" cy="138" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
        {/* hands placed on thighs */}
        <line x1="116" y1="154" x2="114" y2="138" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
