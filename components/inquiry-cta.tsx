'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { vehicles } from '@/lib/vehicles'

export function InquiryCta() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="acquire" className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <span className="font-display text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Begin Acquisition
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-tight tracking-tight text-balance text-foreground sm:text-5xl">
            Request A Quote
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground text-pretty">
            Submit your requirements and our acquisition desk will respond with
            availability, pricing, and compliance details. All inquiries are
            handled with strict confidentiality.
          </p>

          <dl className="mt-10 space-y-5">
            <div className="border-l-2 border-primary pl-4">
              <dt className="font-display text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Direct Line
              </dt>
              <dd className="font-display text-lg font-semibold text-foreground">
                +1 (202) 555-0140
              </dd>
            </div>
            <div className="border-l-2 border-primary pl-4">
              <dt className="font-display text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Acquisition Desk
              </dt>
              <dd className="font-display text-lg font-semibold text-foreground">
                acquisitions@ironclad-armory.com
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
          {submitted ? (
            <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-primary" />
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-foreground">
                Request Received
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Thank you. Our acquisition desk will be in contact within one
                business day.
              </p>
              <Button
                variant="outline"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-sm font-display text-xs font-semibold uppercase tracking-[0.15em]"
              >
                Submit Another
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" htmlFor="name">
                  <input id="name" name="name" required className={inputClass} />
                </Field>
                <Field label="Organization" htmlFor="org">
                  <input id="org" name="org" className={inputClass} />
                </Field>
              </div>
              <Field label="Email" htmlFor="email">
                <input id="email" name="email" type="email" required className={inputClass} />
              </Field>
              <Field label="Platform Of Interest" htmlFor="platform">
                <select id="platform" name="platform" className={inputClass} defaultValue="">
                  <option value="" disabled>
                    Select a platform
                  </option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} — {v.designation}
                    </option>
                  ))}
                  <option value="other">Other / Not Listed</option>
                </select>
              </Field>
              <Field label="Requirements" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={`${inputClass} resize-none`}
                  placeholder="Quantity, timeline, destination, and any specifications."
                />
              </Field>
              <Button
                type="submit"
                size="lg"
                className="h-12 w-full rounded-sm font-display text-sm font-semibold uppercase tracking-[0.15em]"
              >
                Submit Request
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const inputClass =
  'w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary'

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block font-display text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  )
}
