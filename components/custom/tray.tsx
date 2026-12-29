export function Tray({
  title,
  action,
  children,
}: {
  title?: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="bg-tray ring-border/60 rounded-2xl p-1 ring-1">
      {title && (
        <div className="flex items-baseline justify-between border border-transparent px-4 pt-2 pb-2.5">
          <h2 className="text-muted-foreground text-sm">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
