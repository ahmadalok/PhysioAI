import type { ReactNode, SVGProps } from 'react'

export type FigureProps = SVGProps<SVGSVGElement> & { playing?: boolean }

// Shared wrapper: every practice figure renders inside this 200x200 frame.
// Pass playing to run the embedded keyframe loop; otherwise the start pose
// is shown as a static instructional drawing.
export function FigureFrame({ playing, children, ...rest }: FigureProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"
      className={playing ? 'playing' : undefined} {...rest}>
      {children}
    </svg>
  )
}
