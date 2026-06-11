import type { ReactNode, SVGProps } from 'react'

export type FigureProps = SVGProps<SVGSVGElement> & { playing?: boolean }

// Shared wrapper: every practice figure renders inside this 200x200 frame.
// Pass playing to run the embedded keyframe loop; otherwise the start pose
// is shown as a static instructional drawing.
export function FigureFrame({ playing, children, className, ...rest }: FigureProps & { children: ReactNode }) {
  // Merge rather than overwrite: callers pass sizing classes while `playing`
  // must survive to trigger the embedded animation.
  const merged = [playing ? 'playing' : null, className].filter(Boolean).join(' ')
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"
      className={merged || undefined} {...rest}>
      {children}
    </svg>
  )
}
