import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { aboutContent, organization } from '@/data/organization'
import { Award, Eye, Flag } from 'lucide-react'

export function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Who we are, what we stand for, and the values that guide our work"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading title="Who We Are" />
          <div className="max-w-4xl space-y-4 text-lg leading-relaxed text-aado-muted">
            <p>{aboutContent.whoWeAre}</p>
            <p>{aboutContent.registration}</p>
            <p>{aboutContent.approach}</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-surface">
        <div className="container-aado">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-aado-primary/10">
                <Eye className="h-6 w-6 text-aado-primary" />
              </div>
              <h2 className="text-2xl font-bold text-aado-primary-dark">Vision</h2>
              <p className="mt-4 leading-relaxed text-aado-muted">{organization.vision}</p>
            </div>
            <div className="card">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-aado-accent/10">
                <Flag className="h-6 w-6 text-aado-accent" />
              </div>
              <h2 className="text-2xl font-bold text-aado-primary-dark">Mission</h2>
              <p className="mt-4 leading-relaxed text-aado-muted">{organization.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Core Values"
            subtitle="The principles that guide every program and partnership"
            centered
          />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {organization.coreValues.map((value) => (
              <div
                key={value}
                className="flex flex-col items-center rounded-xl border border-gray-100 bg-white p-5 text-center shadow-sm"
              >
                <Award className="h-6 w-6 text-aado-accent" />
                <span className="mt-3 font-semibold text-aado-primary-dark">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-primary text-white">
        <div className="container-aado text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-aado-accent">
            Legal Registration
          </p>
          <p className="mt-4 text-lg">
            Registered with the {organization.registrationAuthority} on{' '}
            {organization.registrationDate}
          </p>
          <p className="mt-2 text-2xl font-bold">Certificate No. {organization.certificateNo}</p>
        </div>
      </section>
    </>
  )
}
