interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export function SectionHeading({
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      <h2
        className={`font-heading text-3xl font-bold tracking-tight md:text-4xl ${
          light ? 'text-primary-foreground' : 'text-primary-dark dark:text-foreground'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-3xl text-lg leading-relaxed ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-primary-foreground/90' : 'text-muted'}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-accent ${
          centered ? 'mx-auto' : ''
        }`}
      />
    </div>
  )
}
