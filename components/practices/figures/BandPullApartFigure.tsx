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
        @keyframes bpa-left {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(-50deg); }
          100% { transform: rotate(-48deg); }
        }
        @keyframes bpa-right {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(50deg); }
          100% { transform: rotate(48deg); }
        }
        @keyframes bpa-stretch {
          0%   { transform: scaleX(1); }
          55%  { transform: scaleX(2.4); }
          100% { transform: scaleX(2.3); }
        }
        .bpa-target { animation: bpa-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bpa-target { animation-play-state: running; }
        @keyframes bpa-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .bpa-second { animation: bpa-chest 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .bpa-second { animation-play-state: running; }
        @keyframes bpa-chest {
          0%   { transform: translateY(0); }
          55%  { transform: translateY(-3px); }
          100% { transform: translateY(-2px); }
        }
        .bpa-arrow { animation: bpa-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .bpa-arrow { animation-play-state: running; }
        @keyframes bpa-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* torso */}
      <line x1="100" y1="126" x2="100" y2="168" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="100" y1="168" x2="86" y2="194" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="100" y1="168" x2="114" y2="194" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* neck + head */}
      <line x1="100" y1="122" x2="100" y2="112" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <circle cx="100" cy="101" r="9" fill="currentColor" opacity={0.3} />
      {/* shoulders — chest rises slightly during retraction */}
      <g className="bpa-second" style={{ transformOrigin: '100px 130px' }}>
        <line x1="76" y1="130" x2="124" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* upper mid-back / rhomboid glow between shoulder blades */}
      <g className="bpa-target">
        <ellipse cx="100" cy="130" rx="22" ry="11" fill="#e11d48" opacity={0.8} stroke="none" />
      </g>
      {/* left arm rotates around left shoulder */}
      <g className="bpa-left-arm" style={{ transformOrigin: '76px 130px' }}>
        <line x1="76" y1="130" x2="50" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand */}
        <circle cx="50" cy="130" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* right arm rotates around right shoulder */}
      <g className="bpa-right-arm" style={{ transformOrigin: '124px 130px' }}>
        <line x1="124" y1="130" x2="150" y2="130" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand */}
        <circle cx="150" cy="130" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* band between hands, stretches from center */}
      <g className="bpa-band" style={{ transformOrigin: '100px 130px' }}>
        <line x1="50" y1="130" x2="150" y2="130" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
      </g>
      {/* direction arc — outward arcs near right arm */}
      <path
        d="M 152 122 A 12 12 0 0 1 164 130"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="bpa-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="164,130 156,126 160,138" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
