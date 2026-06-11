import { FigureFrame, type FigureProps } from './FigureFrame'

// Front view; elbow bent 90deg at side, forearm group rotates outward ~45deg around the elbow.
export function BandExternalRotationFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .ber-forearm { animation: ber-rotate 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ber-forearm { animation-play-state: running; }
        @keyframes ber-rotate {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(45deg); }
          100% { transform: rotate(43deg); }
        }
        .ber-target { animation: ber-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ber-target { animation-play-state: running; }
        @keyframes ber-pulse { from { opacity: 0.55 } to { opacity: 0.95 } }
        .ber-second { animation: ber-band 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .ber-second { animation-play-state: running; }
        @keyframes ber-band {
          0%   { transform: scaleY(1); }
          55%  { transform: scaleY(1.06); }
          100% { transform: scaleY(1.05); }
        }
        .ber-arrow { animation: ber-dash 1.2s linear infinite; animation-play-state: paused; }
        .playing .ber-arrow { animation-play-state: running; }
        @keyframes ber-dash { to { stroke-dashoffset: -16; } }
      `}</style>
      {/* wall anchor line */}
      <line x1="170" y1="100" x2="170" y2="160" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso */}
      <line x1="100" y1="130" x2="100" y2="172" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* legs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="100" y1="172" x2="86" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        <line x1="100" y1="172" x2="114" y2="196" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* short neck line + head */}
      <line x1="100" y1="130" x2="100" y2="118" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      <circle cx="100" cy="107" r="9" fill="currentColor" opacity={0.3} />
      {/* shoulders */}
      <line x1="76" y1="134" x2="124" y2="134" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* left arm hangs — non-working, de-emphasise */}
      <g opacity={0.18}>
        <line x1="76" y1="134" x2="70" y2="168" stroke="currentColor" strokeWidth={11} strokeLinecap="round" />
        {/* hand */}
        <circle cx="70" cy="168" r="3" fill="currentColor" opacity={0.3} />
      </g>
      {/* right upper arm, elbow bent 90deg at side */}
      <line x1="124" y1="134" x2="124" y2="156" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
      {/* rotator cuff glow near shoulder joint */}
      <g className="ber-forearm" style={{ transformOrigin: '124px 156px' }}>
        {/* forearm goes inward toward centerline at rest */}
        <line x1="124" y1="156" x2="150" y2="156" stroke="currentColor" strokeWidth={11} opacity={0.3} strokeLinecap="round" />
        {/* hand circle at end of forearm */}
        <circle cx="150" cy="156" r="3" fill="currentColor" opacity={0.3} />
        {/* resistance band from hand to wall — bows subtly (secondary) */}
        <g className="ber-second" style={{ transformOrigin: '160px 156px' }}>
          <line x1="150" y1="156" x2="170" y2="156" stroke="currentColor" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        </g>
        <g className="ber-target">
          <ellipse cx="124" cy="145" rx="12" ry="9.6" fill="#e11d48" opacity={0.8} stroke="none" />
        </g>
      </g>
      {/* direction arc following the forearm sweep */}
      <path
        d="M 150 148 A 16 16 0 0 1 162 156"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        opacity={0.5}
        strokeLinecap="round"
        className="ber-arrow"
        style={{ strokeDasharray: '4 4' }}
      />
      <polygon points="162,156 154,152 162,148" fill="currentColor" opacity={0.5} />
    </FigureFrame>
  )
}
