import { FigureFrame, type FigureProps } from './FigureFrame'

// Seated foot on a small ball; foot group slides back and forth ~10px over the ball.
export function PlantarBallRollFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .pbr-foot { animation: pbr-roll 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .pbr-foot { animation-play-state: running; }
        @keyframes pbr-roll {
          0%   { transform: translateX(0); }
          55%  { transform: translateX(11px); }
          100% { transform: translateX(10px); }
        }
        .pbr-target { animation: pbr-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .pbr-target { animation-play-state: running; }
        @keyframes pbr-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .pbr-second { animation: pbr-ankle 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .pbr-second { animation-play-state: running; }
        @keyframes pbr-ankle {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(2deg); }
          100% { transform: rotate(2deg); }
        }
        .pbr-arrow { animation: pbr-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .pbr-arrow { animation-play-state: running; }
        @keyframes pbr-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="158" x2="186" y2="158" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* ground shadow */}
      <ellipse cx="118" cy="159" rx="30" ry="4" fill="currentColor" opacity={0.08} />
      {/* seat (equipment) */}
      <line x1="54" y1="110" x2="110" y2="110" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      {/* torso seated */}
      <path d="M 80 110 Q 81 90 80 70" stroke="currentColor" strokeWidth={11} opacity={0.3} fill="none" strokeLinecap="round" />
      {/* short neck line */}
      <line x1="80" y1="70" x2="80" y2="62" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* head */}
      <circle cx="80" cy="53" r="9" fill="currentColor" opacity={0.3} />
      {/* hands resting on knees */}
      <line x1="80" y1="90" x2="104" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <circle cx="104" cy="110" r="3" fill="currentColor" opacity={0.3} />
      {/* thigh on seat */}
      <line x1="80" y1="110" x2="130" y2="110" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* shin downward — secondary ankle flexes 2deg */}
      <g className="pbr-second" style={{ transformOrigin: '130px 110px' }}>
        <line x1="130" y1="110" x2="130" y2="158" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* ball on floor (equipment) */}
      <circle cx="118" cy="152" r="6" stroke="currentColor" strokeWidth="3" opacity="0.6" fill="none" />
      {/* foot group slides over ball */}
      <g className="pbr-foot" style={{ transformOrigin: '130px 158px' }}>
        <line x1="112" y1="158" x2="138" y2="158" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* sole/arch glow rides the sliding foot group */}
        <g className="pbr-target">
          <ellipse cx="118" cy="158" rx="14.4" ry="6" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arc — back-and-forth arc above the foot */}
      <path
        d="M 112 150 A 16 10 0 0 1 128 144"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="pbr-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="128,144 122,138 132,138" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
