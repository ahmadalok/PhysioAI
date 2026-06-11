import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on the back, knees bent; hips lift from the floor and lower again.
export function GluteBridgeFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .gb-hips { animation: gb-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gb-hips { animation-play-state: running; }
        @keyframes gb-lift { from { transform: translateY(0); } to { transform: translateY(-26px); } }
        .gb-target { animation: gb-pulse 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gb-target { animation-play-state: running; }
        @keyframes gb-pulse { from { opacity: 0.12 } to { opacity: 0.28 } }
      `}</style>
      <line x1="14" y1="160" x2="186" y2="160" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      <circle cx="36" cy="150" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      <g className="gb-hips" style={{ transformOrigin: '46px 152px' }}>
        <polyline points="46,152 104,150" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* glute glow rides the lifting hip segment */}
        <g className="gb-target">
          <ellipse cx="75" cy="152" rx="22" ry="10" fill="currentColor" opacity={0.18} stroke="none" />
        </g>
      </g>
      {/* lower leg stays planted — de-emphasise */}
      <g opacity={0.45}>
        <polyline points="104,150 132,118 142,158" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    </FigureFrame>
  )
}
