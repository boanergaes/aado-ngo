import { CheckCircle } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { impactContent } from '@/data/organization'

export function ImpactPage() {
  return (
    <>
      <PageHero
        title="Our Impact"
        subtitle="Creating measurable and lasting change in vulnerable communities"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Our Work', to: '/programs' },
          { label: 'Our Impact' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <div className="mx-auto max-w-4xl space-y-4 text-lg leading-relaxed text-aado-muted">
            <p>{impactContent.intro}</p>
            <p>{impactContent.measurement}</p>
            <p>{impactContent.reporting}</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-surface">
        <div className="container-aado">
          <SectionHeading
            title="We Aspire to Achieve"
            subtitle="Our impact goals as programs expand across the region"
            centered
          />

          <ul className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            {impactContent.aspirations.map((aspiration) => (
              <li
                key={aspiration}
                className="flex items-start gap-3 rounded-xl bg-white p-5 shadow-sm"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-aado-primary" />
                <span className="text-aado-muted">{aspiration}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-aado-primary text-white">
        <div className="container-aado text-center">
          <SectionHeading title="Our Commitment" light centered />
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/90">
            {impactContent.commitment}
          </p>
        </div>
      </section>
    </>
  )
}
