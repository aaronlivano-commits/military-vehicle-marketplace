import { Shield } from 'lucide-react'

const cols = [
  {
    title: 'Collection',
    links: ['Main Battle Tanks', 'Light Tanks', 'Artillery', 'Fighting Vehicles'],
  },
  {
    title: 'Company',
    links: ['About', 'Compliance', 'Logistics', 'Careers'],
  },
  {
    title: 'Support',
    links: ['Acquisition Desk', 'Field Service', 'Spare Parts', 'Contact'],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <Shield className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-semibold uppercase tracking-[0.2em] text-foreground">
                Ironclad
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
              A premier dealer of certified armored fighting vehicles and main
              battle tanks. Acquisition handled end to end.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#collection"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Ironclad Armory. All rights reserved.
          </p>
          <p className="max-w-lg text-xs leading-relaxed text-muted-foreground">
            Fictional demonstration site. All vehicles, pricing, and content are
            illustrative and for design purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}
