const stats = [
  { value: '240+', label: 'Units Delivered' },
  { value: '38', label: 'Nations Served' },
  { value: '100%', label: 'Inspection Certified' },
  { value: '24/7', label: 'Logistics Support' },
]

export function StatsBar() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border md:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center justify-center px-4 py-8 text-center ${
              i >= 2 ? 'border-t border-border md:border-t-0' : ''
            }`}
          >
            <span className="font-display text-4xl font-bold text-primary">
              {stat.value}
            </span>
            <span className="mt-1 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
