import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ourStoryContent, organization } from '@/data/organization'
import { Calendar, MapPin, Users } from 'lucide-react'

export function OurStoryPage() {
  const milestones = [
    {
      icon: Users,
      year: '2026',
      title: 'Founded by Young Professionals',
      description: ourStoryContent.founding,
    },
    {
      icon: Calendar,
      year: organization.registrationDate,
      title: 'Official Registration',
      description: ourStoryContent.registration,
    },
    {
      icon: MapPin,
      year: '2026–Present',
      title: 'Focus on the Somali Region',
      description: ourStoryContent.growth,
    },
  ]

  return (
    <>
      <PageHero
        title="Our Story"
        subtitle="From a shared vision to a registered NGO serving vulnerable communities"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about' },
          { label: 'Our Story' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Our Journey"
            subtitle="Building pathways from relief to resilience"
          />

          <div className="relative space-y-12 before:absolute before:left-6 before:top-2 before:h-[calc(100%-2rem)] before:w-0.5 before:bg-aado-primary/20 md:before:left-1/2 md:before:-translate-x-px">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.title}
                className={`relative flex flex-col gap-6 md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-6 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-aado-primary md:left-1/2" />
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <span className="text-sm font-bold text-aado-accent">{milestone.year}</span>
                  <h3 className="mt-1 text-xl font-bold text-aado-primary-dark">
                    {milestone.title}
                  </h3>
                </div>
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                  <div className="ml-12 card md:ml-0">
                    <milestone.icon className="h-6 w-6 text-aado-primary" />
                    <p className="mt-3 leading-relaxed text-aado-muted">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
