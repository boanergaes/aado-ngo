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
        className={`text-3xl font-bold tracking-tight md:text-4xl ${
          light ? 'text-white' : 'text-aado-primary-dark'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-3xl text-lg leading-relaxed ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-white/90' : 'text-aado-muted'}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-aado-accent ${
          centered ? 'mx-auto' : ''
        }`}
      />
    </div>
  )
}
