import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { socialIcons } from '@/components/ui/SocialIcons'
import { organization } from '@/data/organization'
import { isPlaceholder, PlaceholderBadge } from '@/components/ui/PlaceholderBadge'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-aado-primary-dark text-white">
      <div className="container-aado section-padding">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-lg font-bold">
              AADO
            </div>
            <p className="text-sm leading-relaxed text-white/80">
              {organization.name} — improving lives through humanitarian action
              and sustainable development in Ethiopia and the Horn of Africa.
            </p>
            <p className="mt-3 text-xs text-white/60">
              Registered {organization.registrationDate} · Cert. No.{' '}
              {organization.certificateNo}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-aado-accent">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/about" className="hover:text-white hover:underline">About Us</Link></li>
              <li><Link to="/programs" className="hover:text-white hover:underline">What We Do</Link></li>
              <li><Link to="/projects" className="hover:text-white hover:underline">Projects</Link></li>
              <li><Link to="/news-events" className="hover:text-white hover:underline">News & Events</Link></li>
              <li><Link to="/careers" className="hover:text-white hover:underline">Careers</Link></li>
              <li><Link to="/get-involved" className="hover:text-white hover:underline">Get Involved</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-aado-accent">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aado-accent" />
                <span>{organization.contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-aado-accent" />
                <span className="flex flex-wrap items-center gap-2">
                  {organization.contact.phone}
                  {isPlaceholder(organization.contact.phone) && (
                    <PlaceholderBadge inline label="TODO" />
                  )}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-aado-accent" />
                <span className="flex flex-wrap items-center gap-2">
                  {organization.contact.email}
                  {isPlaceholder(organization.contact.email) && (
                    <PlaceholderBadge inline label="TODO" />
                  )}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-aado-accent">
              Follow Us
            </h3>
            <div className="flex gap-3">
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
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition hover:bg-aado-accent"
                  onClick={isPlaceholder(url) ? (e) => e.preventDefault() : undefined}
                  title={isPlaceholder(url) ? `[PLACEHOLDER: ${label} URL]` : label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            {Object.values(organization.social).some(isPlaceholder) && (
              <p className="mt-3 flex items-center gap-2 text-xs text-amber-200">
                <PlaceholderBadge inline label="Social links pending" />
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/60">
          <p>
            © {currentYear} {organization.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
