import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { StatsBar } from '@/components/stats-bar'
import { VehicleGallery } from '@/components/vehicle-gallery'
import { FeaturedVehicle } from '@/components/featured-vehicle'
import { Capabilities } from '@/components/capabilities'
import { InquiryCta } from '@/components/inquiry-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatsBar />
        <VehicleGallery />
        <FeaturedVehicle />
        <Capabilities />
        <InquiryCta />
      </main>
      <SiteFooter />
    </>
  )
}
