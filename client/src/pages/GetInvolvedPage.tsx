import { useState, type FormEvent } from 'react'
import {
  DollarSign,
  HandHeart,
  Handshake,
  Heart,
  Mail,
  Target,
  Users,
} from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderBadge } from '@/components/ui/PlaceholderBadge'

export function GetInvolvedPage() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleNewsletterSubmit(e: FormEvent) {
    e.preventDefault()
    setSubscribed(true)
  }

  const options = [
    {
      id: 'donate',
      icon: DollarSign,
      title: 'Donate',
      description:
        'Support AADO humanitarian and development programs. Your contribution helps us deliver life-saving assistance and build sustainable livelihoods for vulnerable communities in the Somali Region and beyond.',
      cta: 'Donate Now',
      placeholder: true,
    },
    {
      id: 'volunteer',
      icon: HandHeart,
      title: 'Volunteer',
      description:
        'Join our community outreach volunteers supporting awareness campaigns, local event coordination, and community engagement activities across the Somali Regional State.',
      cta: 'View Volunteer Opportunities',
      link: '/careers',
    },
    {
      id: 'partner',
      icon: Handshake,
      title: 'Become a Partner',
      description:
        'Partner with AADO as a donor, implementing organization, government institution, or private sector collaborator to expand impact across Ethiopia and the Horn of Africa.',
      cta: 'Contact Us to Partner',
      link: '/contact',
    },
    {
      id: 'fund',
      icon: Target,
      title: 'Fund a Project',
      description:
        'Directly fund specific AADO projects in humanitarian response, WASH, livelihoods, youth empowerment, or climate resilience programming.',
      cta: 'Explore Projects',
      link: '/projects',
    },
  ]

  return (
    <>
      <PageHero
        title="Get Involved"
        subtitle="Join us in building pathways from relief to resilience"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Get Involved' }]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Ways to Get Involved"
            subtitle="Every contribution — financial, time, or partnership — makes a difference"
            centered
          />

          <div className="grid gap-8 md:grid-cols-2">
            {options.map(({ id, icon: Icon, title, description, cta, link, placeholder }) => (
              <article key={id} id={id} className="card scroll-mt-24">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-aado-primary/10">
                  <Icon className="h-7 w-7 text-aado-primary" />
                </div>
                <h3 className="text-xl font-bold text-aado-primary-dark">{title}</h3>
                <p className="mt-3 leading-relaxed text-aado-muted">{description}</p>
                {placeholder ? (
                  <div className="mt-6">
                    <div className="placeholder-block p-4 text-center">
                      <PlaceholderBadge label="DONATION FORM PLACEHOLDER" />
                      <p className="mt-3 text-sm text-aado-muted">
                        [PLACEHOLDER: Online donation form / payment gateway integration]
                      </p>
                      <button type="button" className="btn-accent mt-4" disabled>
                        {cta}
                      </button>
                    </div>
                  </div>
                ) : (
                  <a href={link} className="btn-primary mt-6 inline-flex">
                    {cta}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="newsletter" className="section-padding bg-aado-surface scroll-mt-24">
        <div className="container-aado">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-aado-primary/10">
              <Mail className="h-7 w-7 text-aado-primary" />
            </div>
            <SectionHeading
              title="Subscribe to Our Newsletter"
              subtitle="Receive program updates, success stories, and event announcements"
              centered
            />

            {subscribed ? (
              <div className="rounded-lg bg-green-50 p-6 text-green-800">
                <Heart className="mx-auto h-8 w-8" />
                <p className="mt-3 font-semibold">Thank you for subscribing!</p>
                <p className="mt-1 text-sm">
                  [PLACEHOLDER: Connect to email service provider for actual subscriptions]
                </p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-aado-primary focus:outline-none focus:ring-2 focus:ring-aado-primary/20"
                />
                <button type="submit" className="btn-primary">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-primary text-white">
        <div className="container-aado text-center">
          <Users className="mx-auto h-12 w-12 text-aado-accent" />
          <h2 className="mt-4 text-2xl font-bold">Together We Can Make a Difference</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            Whether you donate, volunteer, partner, or fund a project — your support helps
            AADO deliver humanitarian assistance and sustainable development to the
            communities that need it most.
          </p>
        </div>
      </section>
    </>
  )
}
