import { ClipboardCheck, Truck, Wrench, FileCheck2 } from 'lucide-react'

const items = [
  {
    icon: ClipboardCheck,
    title: 'Certified Inspection',
    body: 'Every platform undergoes a documented multi-point mechanical and structural inspection before listing.',
  },
  {
    icon: FileCheck2,
    title: 'Compliant Transfer',
    body: 'End-use documentation and export licensing handled by our compliance team in full accordance with regulation.',
  },
  {
    icon: Truck,
    title: 'Global Logistics',
    body: 'Secured heavy-haul transport and shipping coordinated door to door across 38 nations.',
  },
  {
    icon: Wrench,
    title: 'Lifetime Support',
    body: 'Spare parts sourcing, field-service technicians, and maintenance programs available post-acquisition.',
  },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="max-w-2xl">
        <span className="font-display text-xs font-medium uppercase tracking-[0.25em] text-primary">
          How We Operate
        </span>
        <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-balance text-foreground sm:text-5xl">
          Acquisition, Handled End To End
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="bg-card p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary/15 text-primary">
              <item.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-wide text-foreground">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
