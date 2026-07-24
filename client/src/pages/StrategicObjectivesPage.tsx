import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { strategicObjectives } from '@/data/organization'

export function StrategicObjectivesPage() {
  return (
    <>
      <PageHero
        title="Strategic Objectives"
        subtitle="Guiding our mission to build resilient, inclusive, and self-reliant communities"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about' },
          { label: 'Strategic Objectives' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Our Strategic Objectives"
            subtitle="To achieve its mission and contribute to its vision, AADO is guided by the following strategic objectives"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {strategicObjectives.map((objective, index) => (
              <article key={objective.title} className="card">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-primary-dark dark:text-foreground">
                      {objective.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {objective.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
