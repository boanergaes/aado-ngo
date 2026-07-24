import { Link } from 'react-router-dom'
import {
  Banknote,
  Building2,
  CloudSun,
  Droplets,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Lightbulb,
  Shield,
  Sparkles,
  Users,
  Wheat,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  'heart-handshake': HeartHandshake,
  wheat: Wheat,
  banknote: Banknote,
  'cloud-sun': CloudSun,
  'heart-pulse': HeartPulse,
  droplets: Droplets,
  'graduation-cap': GraduationCap,
  shield: Shield,
  users: Users,
  sparkles: Sparkles,
  landmark: Landmark,
  'building-2': Building2,
  lightbulb: Lightbulb,
}

interface ProgramIconProps {
  icon: string
  className?: string
}

export function ProgramIcon({ icon, className = 'h-6 w-6' }: ProgramIconProps) {
  const Icon = iconMap[icon] ?? HeartHandshake
  return <Icon className={className} aria-hidden="true" />
}

interface PageHeroProps {
  title: string
  subtitle?: string
  breadcrumb?: { label: string; to?: string }[]
}

export function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="bg-surface py-12 md:py-16">
      <div className="container-aado">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumb.map((item, index) => (
                <li key={item.label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="hover:text-primary hover:underline"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-primary-dark dark:text-foreground">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="font-heading text-3xl font-bold text-primary-dark dark:text-foreground md:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-3xl text-lg text-muted">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
