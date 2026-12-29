export const trayActionClassName =
  'text-muted-foreground hover:text-foreground hover:bg-foreground/5 focus-visible:outline-ring -mx-2 -my-1 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs transition-[color,background-color,box-shadow,scale] duration-150 ease-out hover:inset-shadow-xs focus-visible:outline-2 motion-safe:active:scale-96'

export function Tray({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="bg-tray ring-border/60 rounded-2xl p-1 ring-1">
      <div className="flex items-baseline justify-between border border-transparent px-4 pt-2 pb-2.5">
        <h2 className="text-muted-foreground text-sm">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}
