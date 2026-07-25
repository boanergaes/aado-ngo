import { Link } from 'react-router-dom'
import { organization } from '@/data/organization'

interface LogoProps {
  variant?: 'header' | 'footer'
  showText?: boolean
}

export function Logo({ variant = 'header', showText = true }: LogoProps) {
  const isFooter = variant === 'footer'

  return (
    <Link to="/" className="flex items-center gap-3">
      <img
        src= {isFooter ? "/AADO-logo.png" : "/AADO-header-logo.png"}
        alt={`${organization.shortName} logo`}
        className={
          isFooter
            ? 'h-54 w-54 rounded-lg bg-surface-elevated/10 object-contain p-1'
            : 'shrink-0 rounded-lg object-cover object-top'
        }
        style={
          isFooter
            ? undefined
            : {
                height: 'calc(var(--header-height) - 1rem)',
                width: 'calc(var(--header-height) - 1rem)',
              }
        }
      />
      {showText && (
        <div className="hidden sm:block">
          <p
            className={`font-heading text-2xl font-[700] leading-tight ${
              isFooter ? 'text-footer-foreground' : 'text-primary-dark dark:text-foreground'
            }`}
          >
            {organization.shortName}
          </p>
          <p
            className={`text-s ${isFooter ? 'text-footer-muted' : 'text-muted'}`}
          >
            Access Aid & Development
          </p>
        </div>
      )}
    </Link>
  )
}
