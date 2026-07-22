import { AlertTriangle } from 'lucide-react'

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
        className={`inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-800 ${className}`}
        title="This content is a placeholder and should be replaced"
      >
        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
        {label}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800 ${className}`}
      title="This content is a placeholder and should be replaced"
    >
      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  )
}

interface PlaceholderTextProps {
  children: string
  className?: string
  as?: 'span' | 'p' | 'div'
}

export function PlaceholderText({
  children,
  className = '',
  as: Tag = 'span',
}: PlaceholderTextProps) {
  const placeholder = isPlaceholder(children)

  return (
    <Tag
      className={`${placeholder ? 'placeholder-block' : ''} ${className}`}
    >
      {placeholder && (
        <span className="mb-2 block">
          <PlaceholderBadge />
        </span>
      )}
      {children}
    </Tag>
  )
}

interface PlaceholderWrapperProps {
  isPlaceholder?: boolean
  children: React.ReactNode
  className?: string
}

export function PlaceholderWrapper({
  isPlaceholder: placeholder = false,
  children,
  className = '',
}: PlaceholderWrapperProps) {
  if (!placeholder) return <>{children}</>

  return (
    <div className={`placeholder-block ${className}`}>
      <div className="mb-3">
        <PlaceholderBadge />
      </div>
      {children}
    </div>
  )
}
