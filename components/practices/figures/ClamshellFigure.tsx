import { FigureFrame, type FigureProps } from './FigureFrame'

// Side-lying, knees bent stacked; top knee/thigh group opens upward (~35deg) keeping feet together.
export function ClamshellFigure(props: FigureProps) {
  return (
    <FigureFrame {...props}>
      <style>{`
        .cs-topleg { animation: cs-open 2.4s ease-in-out infinite alternate; animation-play-state: paused; }
        .playing .cs-topleg { animation-play-state: running; }
        @keyframes cs-open { from { transform: rotate(0deg); } to { transform: rotate(-35deg); } }
      `}</style>
      {/* floor */}
      <line x1="14" y1="162" x2="186" y2="162" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      {/* torso side-lying */}
      <line x1="60" y1="148" x2="136" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* head + neck */}
      <line x1="136" y1="148" x2="148" y2="140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="154" cy="132" r="9" stroke="currentColor" strokeWidth="5" fill="none" />
      {/* bottom leg: thigh + shin (fixed) */}
      <line x1="60" y1="148" x2="44" y2="128" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="44" y1="128" x2="20" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* top knee opens around hip, feet stay together (pivot at hip, foot stays near bottom shin end) */}
      <g className="cs-topleg" style={{ transformOrigin: '60px 148px' }}>
        <line x1="60" y1="148" x2="44" y2="128" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <line x1="44" y1="128" x2="20" y2="148" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* supporting arm */}
      <line x1="110" y1="148" x2="128" y2="132" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </FigureFrame>
  )
}
