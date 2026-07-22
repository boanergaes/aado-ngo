import { PageHero, ProgramIcon } from '@/components/ui/PageHero'
import { programs, programsIntro } from '@/data/programs'

export function ProgramsPage() {
  return (
    <>
      <PageHero
        title="What We Do"
        subtitle="Integrated humanitarian and development programs"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Our Work', to: '/programs' },
          { label: 'What We Do' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <p className="mx-auto mb-12 max-w-4xl text-center text-lg leading-relaxed text-aado-muted">
            {programsIntro}
          </p>

          <div className="grid gap-8">
            {programs.map((program) => (
              <article
                key={program.id}
                id={program.id}
                className="card scroll-mt-24"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-aado-primary/10">
                    <ProgramIcon icon={program.icon} className="h-7 w-7 text-aado-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-aado-primary-dark">
                      {program.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-aado-muted">
                      {program.description}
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
