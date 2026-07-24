import { ArrowRight, Crosshair } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[92vh] w-full overflow-hidden">
      {/* Background image */}
      <img
        src="/images/hero-tank.png"
        alt="Main battle tank on a desert plain at dusk"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 pt-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-primary/40 bg-primary/10 px-3 py-1.5">
            <Crosshair className="h-3.5 w-3.5 text-primary" />
            <span className="font-display text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Certified Armored Platforms
            </span>
          </div>

          <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
            Steel Built
            <br />
            <span className="text-primary">For The Field</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            IRONCLAD ARMORY brokers the world&apos;s most capable main battle
            tanks and armored fighting vehicles. Inspected, documented, and
            delivered to spec — acquisition handled end to end.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#collection" />}
              nativeButton={false}
              size="lg"
              className="h-12 rounded-sm px-7 font-display text-sm font-semibold uppercase tracking-[0.15em]"
            >
              Browse Collection
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              render={<a href="#acquire" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 rounded-sm border-border bg-background/40 px-7 font-display text-sm font-semibold uppercase tracking-[0.15em] backdrop-blur-sm hover:bg-accent"
            >
              Request A Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
