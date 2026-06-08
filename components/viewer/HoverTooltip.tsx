// components/viewer/HoverTooltip.tsx
interface HoverTooltipProps {
  name: string | null
  region: string | null
}

export function HoverTooltip({ name, region }: HoverTooltipProps) {
  if (!name) return null
  return (
    <div className="absolute pointer-events-none z-10 top-4 left-1/2 -translate-x-1/2
      px-3 py-1.5 rounded-lg text-xs border backdrop-blur-sm
      dark:bg-emd-bg/90 dark:border-emd-accent dark:text-emd-accent
      bg-clinical-bg/90 border-clinical-accent text-clinical-accent">
      <span className="font-semibold">{name}</span>
      {region && <span className="dark:text-emd-muted text-clinical-muted ml-2">· {region}</span>}
    </div>
  )
}
