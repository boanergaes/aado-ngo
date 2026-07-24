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
          <div className="max-w-4xl space-y-4 text-lg leading-relaxed text-muted">
            <p>{aboutContent.whoWeAre}</p>
            <p>{aboutContent.registration}</p>
            <p>{aboutContent.approach}</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-aado">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-primary-dark dark:text-foreground">Vision</h2>
              <p className="mt-4 leading-relaxed text-muted">{organization.vision}</p>
            </div>
            <div className="card">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Flag className="h-6 w-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-primary-dark dark:text-foreground">Mission</h2>
              <p className="mt-4 leading-relaxed text-muted">{organization.mission}</p>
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
                className="flex flex-col items-center rounded-xl border border-card-border bg-card p-5 text-center shadow-sm"
              >
                <Award className="h-6 w-6 text-accent" />
                <span className="mt-3 font-semibold text-primary-dark dark:text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-aado text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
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
