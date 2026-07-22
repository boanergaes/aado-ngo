import { useState } from 'react'
import { Briefcase, Clock, MapPin } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderWrapper } from '@/components/ui/PlaceholderBadge'
import { careerOpportunities, careerTypeLabels, type CareerType } from '@/data/careers'

const types: CareerType[] = ['job', 'consultancy', 'internship', 'volunteer']

export function CareersPage() {
  const [filter, setFilter] = useState<CareerType | 'all'>('all')

  const filtered =
    filter === 'all'
      ? careerOpportunities
      : careerOpportunities.filter((c) => c.type === filter)

  return (
    <>
      <PageHero
        title="Careers"
        subtitle="Job vacancies, consultancy, internship, and volunteer opportunities"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Join Our Team"
            subtitle="Build your career while making a difference in vulnerable communities"
          />

          <div className="mb-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === 'all'
                  ? 'bg-aado-primary text-white'
                  : 'bg-aado-surface text-aado-muted hover:bg-aado-primary/10'
              }`}
            >
              All Opportunities
            </button>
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
                {careerTypeLabels[type]}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {filtered.map((opportunity) => (
              <PlaceholderWrapper
                key={opportunity.id}
                isPlaceholder={opportunity.isPlaceholder}
              >
                <article className="card">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex rounded-full bg-aado-accent/10 px-3 py-1 text-xs font-semibold text-aado-accent-dark">
                        {careerTypeLabels[opportunity.type]}
                      </span>
                      <h3 className="mt-3 text-xl font-semibold text-aado-primary-dark">
                        {opportunity.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-aado-muted">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {opportunity.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          Deadline: {opportunity.deadline}
                        </span>
                      </div>
                    </div>
                    <Briefcase className="h-8 w-8 text-aado-primary/30" />
                  </div>

                  <p className="mt-4 leading-relaxed text-aado-muted">
                    {opportunity.description}
                  </p>

                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-aado-primary-dark">
                      Requirements
                    </h4>
                    <ul className="mt-2 space-y-1">
                      {opportunity.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-aado-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aado-primary" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button type="button" className="btn-primary mt-6">
                    Apply Now
                  </button>
                </article>
              </PlaceholderWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
