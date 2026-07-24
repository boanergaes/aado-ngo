import { Link } from 'react-router-dom'

interface HeroProps {
  title: string
  subtitle?: string
  primaryCta?: { label: string; to: string }
  secondaryCta?: { label: string; to: string }
  compact?: boolean
}

export function Hero({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light text-primary-foreground ${
        compact ? 'py-16' : 'py-24 md:py-32'
      }`}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary-foreground/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
      </div>

      <div className="container-aado relative">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Access Aid and Development Organization
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/90 md:text-xl">
              {subtitle}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryCta && (
                <Link to={primaryCta.to} className="btn-accent">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  to={secondaryCta.to}
                  className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/80 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground hover:text-primary"
                  style={{ transitionDuration: 'var(--duration-base)' }}
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
