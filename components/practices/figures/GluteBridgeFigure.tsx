import { FigureFrame, type FigureProps } from './FigureFrame'

// Lying on the back, knees bent; hips lift from the floor and lower again.
export function GluteBridgeFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .gb-hips { animation: gb-lift 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .gb-hips { animation-play-state: running; }
        @keyframes gb-lift { from { transform: translateY(0); } to { transform: translateY(-26px); } }
      `}</style>
      <line x1="14" y1="160" x2="186" y2="160" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      <circle cx="36" cy="150" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      <g className="gb-hips" style={{ transformOrigin: '46px 152px' }}>
        <polyline points="46,152 104,150" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <polyline points="104,150 132,118 142,158" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
    </FigureFrame>
  )
}
