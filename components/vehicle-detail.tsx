'use client'

import { useEffect } from 'react'
import { X, Gauge, Users, Crosshair, Cog, Weight, Route } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Vehicle } from '@/lib/vehicles'

const specItems = (v: Vehicle) => [
  { icon: Weight, label: 'Combat Weight', value: v.specs.weight },
  { icon: Users, label: 'Crew', value: v.specs.crew },
  { icon: Crosshair, label: 'Primary Armament', value: v.specs.armament },
  { icon: Cog, label: 'Powerplant', value: v.specs.engine },
  { icon: Gauge, label: 'Top Speed', value: v.specs.topSpeed },
  { icon: Route, label: 'Operational Range', value: v.specs.range },
]

export function VehicleDetail({
  vehicle,
  onClose,
}: {
  vehicle: Vehicle | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!vehicle) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [vehicle, onClose])

  if (!vehicle) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-background/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${vehicle.name} specifications`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-xl border border-border bg-card sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-background/60 text-foreground backdrop-blur-sm transition-colors hover:bg-accent"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden bg-secondary md:aspect-auto">
            <img
              src={vehicle.image || '/placeholder.svg'}
              alt={vehicle.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {vehicle.designation} · {vehicle.year}
            </span>
            <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-foreground">
              {vehicle.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
              {vehicle.summary}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border">
              {specItems(vehicle).map((item) => (
                <div key={item.label} className="bg-card p-4">
                  <dt className="flex items-center gap-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    <item.icon className="h-3.5 w-3.5 text-primary" />
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-base font-semibold text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <div>
                <span className="block font-display text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  Indicative Price
                </span>
                <span className="font-display text-2xl font-bold text-primary">
                  {vehicle.price}
                </span>
              </div>
              <Button
                render={<a href="#acquire" />}
                nativeButton={false}
                onClick={onClose}
                className="rounded-sm font-display text-xs font-semibold uppercase tracking-[0.15em]"
              >
                Request Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
