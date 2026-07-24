import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderBadge } from '@/components/ui/PlaceholderBadge'
import { organization, whereWeWorkContent } from '@/data/organization'
import { Globe, MapPin } from 'lucide-react'

export function WhereWeWorkPage() {
  return (
    <>
      <PageHero
        title="Where We Work"
        subtitle="Headquartered in the Horn of Africa cross-border region"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Our Work', to: '/programs' },
          { label: 'Where We Work' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>{whereWeWorkContent.overview}</p>
              <p>{whereWeWorkContent.primaryArea}</p>
              <p>{whereWeWorkContent.crossBorder}</p>
            </div>

            <div className="card">
              <div className="mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold text-primary-dark dark:text-foreground">Head Office</h2>
              </div>
              <address className="not-italic leading-relaxed text-muted">
                <p className="font-semibold text-primary-dark dark:text-foreground">
                  {organization.headOffice.organization}
                </p>
                <p>{organization.headOffice.district}</p>
                <p>{organization.headOffice.zone}</p>
                <p>{organization.headOffice.region}</p>
                <p>{organization.headOffice.country}</p>
              </address>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-aado">
          <SectionHeading title="Current Geographic Focus" centered />

          <div className="grid gap-4 md:grid-cols-2">
            {whereWeWorkContent.geographicFocus.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl bg-card p-5 shadow-sm">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <p className="text-muted">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Interactive Map"
            subtitle="Explore AADO's areas of operation"
            centered
          />
          <div className="placeholder-block mx-auto flex max-w-4xl flex-col items-center justify-center py-20 text-center">
            <PlaceholderBadge label="MAP PLACEHOLDER" />
            <MapPin className="mt-4 h-12 w-12 text-primary/40" />
            <p className="mt-4 max-w-md text-muted">
              [PLACEHOLDER: Interactive map showing Dolo Bay District, Somali Region, Ethiopia
              and cross-border focus areas (Ethiopia–Somalia–Kenya borderlands)]
            </p>
            <p className="mt-2 text-sm text-warning-foreground">
              Replace with Google Maps embed or Mapbox integration
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
