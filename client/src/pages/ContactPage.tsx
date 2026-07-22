import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { socialIcons } from '@/components/ui/SocialIcons'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { isPlaceholder, PlaceholderBadge } from '@/components/ui/PlaceholderBadge'
import { organization } from '@/data/organization'

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with the AADO team"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading title="Get In Touch" />

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-aado-primary/10">
                    <MapPin className="h-5 w-5 text-aado-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-aado-primary-dark">Office Address</h3>
                    <p className="mt-1 text-aado-muted">{organization.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-aado-primary/10">
                    <Phone className="h-5 w-5 text-aado-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-aado-primary-dark">Phone Numbers</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-aado-muted">
                      {organization.contact.phone}
                      {isPlaceholder(organization.contact.phone) && (
                        <PlaceholderBadge inline label="TODO" />
                      )}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-aado-muted">
                      {organization.contact.phoneSecondary}
                      {isPlaceholder(organization.contact.phoneSecondary) && (
                        <PlaceholderBadge inline label="TODO" />
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-aado-primary/10">
                    <Mail className="h-5 w-5 text-aado-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-aado-primary-dark">Email Addresses</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-aado-muted">
                      General: {organization.contact.email}
                      {isPlaceholder(organization.contact.email) && (
                        <PlaceholderBadge inline label="TODO" />
                      )}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-aado-muted">
                      Media: {organization.contact.emailMedia}
                      {isPlaceholder(organization.contact.emailMedia) && (
                        <PlaceholderBadge inline label="TODO" />
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-aado-primary/10">
                    <Clock className="h-5 w-5 text-aado-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-aado-primary-dark">Office Hours</h3>
                    <p className="mt-1 text-aado-muted">{organization.contact.officeHours}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-aado-primary-dark">Social Media</h3>
                  <div className="mt-3 flex gap-3">
                    {[
                      { icon: socialIcons.Facebook, url: organization.social.facebook, label: 'Facebook' },
                      { icon: socialIcons.LinkedIn, url: organization.social.linkedin, label: 'LinkedIn' },
                      { icon: socialIcons.YouTube, url: organization.social.youtube, label: 'YouTube' },
                      { icon: socialIcons.Instagram, url: organization.social.instagram, label: 'Instagram' },
                    ].map(({ icon: Icon, url, label }) => (
                      <a
                        key={label}
                        href={isPlaceholder(url) ? '#' : url}
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-aado-surface text-aado-primary transition hover:bg-aado-primary hover:text-white"
                        onClick={isPlaceholder(url) ? (e) => e.preventDefault() : undefined}
                        title={isPlaceholder(url) ? `[PLACEHOLDER: ${label} URL]` : label}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionHeading title="Send Us a Message" />

              {submitted ? (
                <div className="rounded-xl bg-green-50 p-8 text-center">
                  <Send className="mx-auto h-10 w-10 text-green-600" />
                  <p className="mt-4 font-semibold text-green-800">
                    Thank you for your message!
                  </p>
                  <p className="mt-2 text-sm text-green-700">
                    [PLACEHOLDER: Connect contact form to backend API / email service]
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-aado-primary-dark">
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        required
                        className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-aado-primary focus:outline-none focus:ring-2 focus:ring-aado-primary/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-aado-primary-dark">
                        Last Name *
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        required
                        className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-aado-primary focus:outline-none focus:ring-2 focus:ring-aado-primary/20"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-aado-primary-dark">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-aado-primary focus:outline-none focus:ring-2 focus:ring-aado-primary/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-aado-primary-dark">
                      Subject *
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      required
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-aado-primary focus:outline-none focus:ring-2 focus:ring-aado-primary/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-aado-primary-dark">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-aado-primary focus:outline-none focus:ring-2 focus:ring-aado-primary/20"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full gap-2">
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                  <p className="text-center text-xs text-aado-muted">
                    [PLACEHOLDER: Form submissions will be connected to Express API backend]
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-aado-surface">
        <div className="container-aado">
          <SectionHeading title="Find Us on the Map" centered />
          <div className="placeholder-block mx-auto flex max-w-4xl flex-col items-center justify-center py-20 text-center">
            <PlaceholderBadge label="MAP PLACEHOLDER" />
            <MapPin className="mt-4 h-12 w-12 text-aado-primary/40" />
            <p className="mt-4 max-w-md text-aado-muted">
              [PLACEHOLDER: Interactive map — Dolo Bay District, Liban Zone, Somali Regional
              State, Ethiopia]
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
