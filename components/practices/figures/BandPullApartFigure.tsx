import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view: arms straight ahead holding a resistance band; arms rotate outward while band stretches.
export function BandPullApartFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .bpa-left-arm { animation: bpa-left 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .bpa-right-arm { animation: bpa-right 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .bpa-band { animation: bpa-stretch 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bpa-left-arm { animation-play-state: running; }
        .playing .bpa-right-arm { animation-play-state: running; }
        .playing .bpa-band { animation-play-state: running; }
        @keyframes bpa-left { from { transform: rotate(0deg); } to { transform: rotate(-50deg); } }
        @keyframes bpa-right { from { transform: rotate(0deg); } to { transform: rotate(50deg); } }
        @keyframes bpa-stretch { from { transform: scaleX(1); } to { transform: scaleX(2.4); } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="126" x2="100" y2="168" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* legs */}
      <line x1="100" y1="168" x2="86" y2="194" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="100" y1="168" x2="114" y2="194" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* neck + head */}
      <line x1="100" y1="122" x2="100" y2="112" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="101" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* shoulders */}
      <line x1="76" y1="130" x2="124" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* left arm rotates around left shoulder */}
      <g className="bpa-left-arm" style={{ transformOrigin: '76px 130px' }}>
        <line x1="76" y1="130" x2="50" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* right arm rotates around right shoulder */}
      <g className="bpa-right-arm" style={{ transformOrigin: '124px 130px' }}>
        <line x1="124" y1="130" x2="150" y2="130" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* band between hands, stretches from center */}
      <g className="bpa-band" style={{ transformOrigin: '100px 130px' }}>
        <line x1="50" y1="130" x2="150" y2="130" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
