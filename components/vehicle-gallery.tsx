'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { vehicles, categories, type Vehicle } from '@/lib/vehicles'
import { VehicleDetail } from '@/components/vehicle-detail'

const statusStyles: Record<Vehicle['status'], string> = {
  Available: 'border-primary/40 bg-primary/10 text-primary',
  Reserved: 'border-border bg-muted text-muted-foreground',
  'Pre-Order': 'border-border bg-accent text-accent-foreground',
}

export function VehicleGallery() {
  const [active, setActive] = useState<(typeof categories)[number]>('All')
  const [selected, setSelected] = useState<Vehicle | null>(null)

  const filtered =
    active === 'All' ? vehicles : vehicles.filter((v) => v.category === active)

  return (
    <section id="collection" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <span className="font-display text-xs font-medium uppercase tracking-[0.25em] text-primary">
            The Collection
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-balance text-foreground sm:text-5xl">
            Available Platforms
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Every vehicle in our inventory is individually inspected and
            documented. Select a platform to view full specifications.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-sm border px-3.5 py-2 font-display text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                active === cat
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((vehicle) => (
          <article
            key={vehicle.id}
            className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/50"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
              <img
                src={vehicle.image || '/placeholder.svg'}
                alt={vehicle.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className={`absolute left-3 top-3 rounded-sm border px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.12em] ${statusStyles[vehicle.status]}`}
              >
                {vehicle.status}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {vehicle.designation}
                </span>
                <span className="font-display text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  {vehicle.category}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-foreground">
                {vehicle.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                {vehicle.summary}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <span className="block font-display text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Indicative
                  </span>
                  <span className="font-display text-xl font-bold text-primary">
                    {vehicle.price}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(vehicle)}
                  className="inline-flex items-center gap-1 rounded-sm border border-border px-3.5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Specs
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <VehicleDetail vehicle={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
