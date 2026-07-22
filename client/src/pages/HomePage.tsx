import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Globe,
  HandHeart,
  Target,
  Users,
} from 'lucide-react'
import { Hero } from '@/components/ui/Hero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProgramIcon } from '@/components/ui/PageHero'
import { homeContent, organization, strategicObjectives } from '@/data/organization'
import { programs } from '@/data/programs'

export function HomePage() {
  const featuredPrograms = programs.slice(0, 6)

  return (
    <>
      <Hero
        title={homeContent.hero.title}
        subtitle={homeContent.hero.subtitle}
        primaryCta={{ label: 'Get Involved', to: '/get-involved' }}
        secondaryCta={{ label: 'Learn About Us', to: '/about' }}
      />

      <section className="section-padding">
        <div className="container-aado">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Who We Are"
                subtitle="A youth-led NGO committed to humanitarian action and sustainable development"
              />
              <div className="space-y-4 text-aado-muted leading-relaxed">
                <p>{homeContent.intro}</p>
                <p>{homeContent.interventions}</p>
              </div>
              <Link to="/about" className="btn-primary mt-6 inline-flex gap-2">
                Read More About AADO
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, label: 'Youth-Led', desc: 'Driven by young professionals' },
                { icon: Globe, label: 'Somali Region', desc: 'Headquartered in Dolo Bay' },
                { icon: HandHeart, label: 'Humanitarian', desc: 'Life-saving assistance' },
                { icon: Target, label: 'Development', desc: 'Sustainable livelihoods' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="card text-center">
                  <Icon className="mx-auto h-8 w-8 text-aado-primary" />
                  <h3 className="mt-3 font-semibold text-aado-primary-dark">{label}</h3>
                  <p className="mt-1 text-sm text-aado-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-surface">
        <div className="container-aado">
          <SectionHeading
            title="What We Do"
            subtitle="Integrated humanitarian and development programs for vulnerable communities"
            centered
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.map((program) => (
              <div key={program.id} className="card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-aado-primary/10">
                  <ProgramIcon icon={program.icon} className="h-6 w-6 text-aado-primary" />
                </div>
                <h3 className="font-semibold text-aado-primary-dark">{program.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-aado-muted">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/programs" className="btn-outline">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Our Strategic Focus"
            subtitle="Guided by clear objectives to deliver lasting impact"
            centered
          />
          <div className="grid gap-4 md:grid-cols-2">
            {strategicObjectives.slice(0, 4).map((obj, index) => (
              <div key={obj.title} className="flex gap-4 rounded-xl border border-gray-100 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-aado-primary text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-aado-primary-dark">{obj.title}</h3>
                  <p className="mt-1 text-sm text-aado-muted">{obj.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/strategic-objectives" className="text-aado-primary hover:underline">
              View all strategic objectives →
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-primary text-white">
        <div className="container-aado text-center">
          <blockquote className="mx-auto max-w-3xl">
            <p className="text-xl leading-relaxed md:text-2xl">{homeContent.belief}</p>
            <footer className="mt-6 text-aado-accent font-semibold">
              — {organization.shortName}
            </footer>
          </blockquote>
          <p className="mx-auto mt-8 max-w-2xl text-white/90">{homeContent.closing}</p>
        </div>
      </section>

      <section className="section-padding bg-aado-surface">
        <div className="container-aado text-center">
          <SectionHeading
            title="Join Us in Making a Difference"
            subtitle="Partner with AADO to build pathways from relief to resilience"
            centered
          />
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/get-involved#donate" className="btn-accent">
              Donate
            </Link>
            <Link to="/get-involved#volunteer" className="btn-primary">
              Volunteer
            </Link>
            <Link to="/get-involved#partner" className="btn-outline">
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
