import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const highlights = [
  'Third-generation composite reactive armor package',
  'Fully stabilized 120mm smoothbore main gun',
  'Digital fire-control with thermal sighting suite',
  'Hunter-killer targeting and battlefield datalink',
]

export function FeaturedVehicle() {
  return (
    <section id="featured" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative order-2 overflow-hidden rounded-lg border border-border lg:order-1">
          <img
            src="/images/featured-tank.png"
            alt="Vanguard MK-IX main battle tank in a hangar"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 rounded-sm border border-border bg-background/80 px-3 py-2 backdrop-blur-sm">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Flagship
            </span>
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-foreground">
              Vanguard MK-IX
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="font-display text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Featured Platform
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-tight tracking-tight text-balance text-foreground sm:text-5xl">
            Engineered To
            <br />
            Dominate
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground text-pretty">
            The Vanguard MK-IX is our most requested main battle tank — a
            proven platform that balances survivability, firepower, and
            mobility for modern combined-arms operations.
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-sm bg-primary/15 text-primary">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-sm leading-relaxed text-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Button
              render={<a href="#acquire" />}
              nativeButton={false}
              size="lg"
              className="h-12 rounded-sm px-7 font-display text-sm font-semibold uppercase tracking-[0.15em]"
            >
              Request Full Dossier
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
