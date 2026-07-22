import { useState } from 'react'
import { Handshake } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderWrapper } from '@/components/ui/PlaceholderBadge'
import { partnerTypeLabels, partners, type PartnerType } from '@/data/partners'

const types: (PartnerType | 'all')[] = [
  'all',
  'donor',
  'implementing',
  'government',
  'private-sector',
  'community',
]

export function PartnersPage() {
  const [filter, setFilter] = useState<PartnerType | 'all'>('all')

  const filtered =
    filter === 'all' ? partners : partners.filter((p) => p.type === filter)

  return (
    <>
      <PageHero
        title="Partners & Donors"
        subtitle="Collaborating for greater impact across the Horn of Africa"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Partners & Donors' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Our Partners"
            subtitle="AADO works with communities, government, development partners, and the private sector"
            centered
          />

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === type
                    ? 'bg-aado-primary text-white'
                    : 'bg-aado-surface text-aado-muted hover:bg-aado-primary/10'
                }`}
              >
                {type === 'all' ? 'All Partners' : partnerTypeLabels[type]}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((partner) => (
              <PlaceholderWrapper key={partner.id} isPlaceholder={partner.isPlaceholder}>
                <article className="card text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-aado-surface">
                    {partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="h-10 w-10 object-contain"
                      />
                    ) : (
                      <Handshake className="h-8 w-8 text-aado-primary/40" />
                    )}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-aado-accent">
                    {partnerTypeLabels[partner.type]}
                  </span>
                  <h3 className="mt-2 font-semibold text-aado-primary-dark">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-aado-muted">
                    {partner.description}
                  </p>
                </article>
              </PlaceholderWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-surface">
        <div className="container-aado text-center">
          <SectionHeading
            title="Partner With AADO"
            subtitle="Join us in building resilient communities across Ethiopia and the Horn of Africa"
            centered
          />
          <a href="/get-involved#partner" className="btn-primary">
            Become a Partner
          </a>
        </div>
      </section>
    </>
  )
}
