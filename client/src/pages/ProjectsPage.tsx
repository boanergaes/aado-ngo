import { useState } from 'react'
import { Calendar, DollarSign, MapPin, Target, TrendingUp, Users } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderWrapper } from '@/components/ui/PlaceholderBadge'
import { projects } from '@/data/projects'

export function ProjectsPage() {
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? '')

  const selected = projects.find((p) => p.id === selectedId) ?? projects[0]

  return (
    <>
      <PageHero
        title="Projects"
        subtitle="Dedicated page listing AADO humanitarian and development projects"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Our Work', to: '/programs' },
          { label: 'Projects' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Our Projects"
            subtitle="Explore AADO's active and planned humanitarian and development initiatives"
          />

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-3 lg:col-span-1">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    selectedId === project.id
                      ? 'border-primary bg-primary/5 shadow-sm'
                      : 'border-card-border bg-card hover:border-primary/30'
                  }`}
                >
                  <p className="font-semibold text-primary-dark dark:text-foreground">{project.name}</p>
                  <p className="mt-1 text-sm text-muted">{project.location}</p>
                </button>
              ))}
            </div>

            {selected && (
              <PlaceholderWrapper
                isPlaceholder={selected.isPlaceholder}
                className="lg:col-span-2"
              >
                <article className="card">
                  <div className="placeholder-block mb-6 flex h-48 items-center justify-center bg-surface">
                    <p className="text-sm text-muted">
                      [PLACEHOLDER: Project photo gallery]
                    </p>
                  </div>

                  <h2 className="text-2xl font-bold text-primary-dark dark:text-foreground">
                    {selected.name}
                  </h2>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <Users className="h-4 w-4 text-primary" />
                      <span>
                        <strong className="text-primary-dark dark:text-foreground">Donor:</strong>{' '}
                        {selected.donor}
                      </span>
                    </div>
                    {selected.budget && (
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span>
                          <strong className="text-primary-dark dark:text-foreground">Budget:</strong>{' '}
                          {selected.budget}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>
                        <strong className="text-primary-dark dark:text-foreground">Duration:</strong>{' '}
                        {selected.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>
                        <strong className="text-primary-dark dark:text-foreground">Location:</strong>{' '}
                        {selected.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="flex items-center gap-2 font-semibold text-primary-dark dark:text-foreground">
                      <Target className="h-5 w-5 text-accent" />
                      Objectives
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {selected.objectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {obj}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <h3 className="flex items-center gap-2 font-semibold text-primary-dark dark:text-foreground">
                      <TrendingUp className="h-5 w-5 text-accent" />
                      Results
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {selected.results.map((result) => (
                        <li key={result} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </PlaceholderWrapper>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
