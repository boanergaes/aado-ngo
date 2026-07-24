import { AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'

interface PlaceholderBadgeProps {
  label?: string
  className?: string
  inline?: boolean
}

export function isPlaceholder(text: string): boolean {
  return text.includes('[PLACEHOLDER:')
}

export function PlaceholderBadge({
  label = 'PLACEHOLDER',
  className = '',
  inline = false,
}: PlaceholderBadgeProps) {
  if (inline) {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded bg-warning-bg px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-warning-foreground ${className}`}
        title="This content is a placeholder and should be replaced"
      >
        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
        {label}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-3 py-1 text-xs font-semibold uppercase tracking-wide text-warning-foreground ${className}`}
      title="This content is a placeholder and should be replaced"
    >
      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  )
}

export function PlaceholderWrapper({
  children,
  label = 'PLACEHOLDER',
  isPlaceholder = true,
  className = '',
}: {
  children: ReactNode
  label?: string
  isPlaceholder?: boolean
  className?: string
}) {
  if (!isPlaceholder) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className={`placeholder-block ${className}`}>
      <div className="absolute -top-3 left-4">
        <PlaceholderBadge label={label} />
      </div>
      {children}
    </div>
  )
}
