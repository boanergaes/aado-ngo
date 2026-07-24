import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { heroIntervalMs, heroSlides, type HeroSlide } from '@/data/homeHero'

function HeroSlideContent({
  slide,
  isActive,
}: {
  slide: HeroSlide
  isActive: boolean
}) {
  if (!isActive) return null

  return (
    <div className="hero-content-enter max-w-4xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-hero-accent drop-shadow-sm">
        {slide.eyebrow}
      </p>
      <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-hero-foreground drop-shadow-md md:text-5xl lg:text-6xl">
        {slide.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-hero-muted drop-shadow-sm md:text-xl line-clamp-3">
        {slide.subtitle}
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link to={slide.primaryCta.to} className="btn-accent">
          {slide.primaryCta.label}
        </Link>
        <Link
          to={slide.secondaryCta.to}
          className="inline-flex items-center justify-center rounded-lg border-2 border-hero-foreground/80 px-6 py-3 text-sm font-semibold text-hero-foreground transition hover:bg-hero-foreground hover:text-primary"
          style={{ transitionDuration: 'var(--duration-base)' }}
        >
          {slide.secondaryCta.label}
        </Link>
      </div>
    </div>
  )
}

export function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + heroSlides.length) % heroSlides.length)
  }, [])

  const goNext = useCallback(() => {
    goTo(activeIndex + 1)
  }, [activeIndex, goTo])

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1)
  }, [activeIndex, goTo])

  useEffect(() => {
    if (isPaused) return

    const timer = window.setInterval(goNext, heroIntervalMs)
    return () => window.clearInterval(timer)
  }, [goNext, isPaused])

  return (
    <section
      className="hero-carousel relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured highlights"
    >
      {/* Background images */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className="absolute inset-0 transition-opacity"
          style={{
            opacity: index === activeIndex ? 1 : 0,
            transitionDuration: 'var(--duration-slow)',
            transitionTimingFunction: 'var(--ease-default)',
          }}
          aria-hidden={index !== activeIndex}
        >
          <div
            className={`absolute inset-0 ${index === activeIndex ? 'hero-image-zoom' : ''}`}
          >
            <img
              src={slide.image}
              alt=""
              className="h-full w-full object-cover"
              style={
                slide.imagePosition
                  ? { objectPosition: slide.imagePosition }
                  : undefined
              }
            />
          </div>
          <div className="absolute inset-0 bg-overlay" />
          <div className="absolute inset-0 bg-gradient-to-r from-overlay via-overlay-light to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="container-aado relative flex h-full flex-col">
        <div className="flex flex-1 items-center py-10 md:py-12">
          <div className="hero-content-slot w-full">
            {heroSlides.map((slide, index) => (
              <div
                key={slide.id}
                className="transition-opacity"
                style={{
                  display: index === activeIndex ? 'block' : 'none',
                }}
                aria-hidden={index !== activeIndex}
              >
                <HeroSlideContent slide={slide} isActive={index === activeIndex} />
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="pb-8">
          <div className="flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Hero slides">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                onClick={() => goTo(index)}
                className="h-2 rounded-full transition-all"
                style={{
                  width: index === activeIndex ? '2rem' : '0.5rem',
                  backgroundColor:
                    index === activeIndex
                      ? 'var(--color-hero-accent)'
                      : 'rgba(255, 255, 255, 0.4)',
                  transitionDuration: 'var(--duration-base)',
                }}
              />
            ))}
            </div>

            <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-hero-foreground/30 text-hero-foreground transition hover:bg-hero-foreground/10"
              style={{ transitionDuration: 'var(--duration-base)' }}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-hero-foreground/30 text-hero-foreground transition hover:bg-hero-foreground/10"
              style={{ transitionDuration: 'var(--duration-base)' }}
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
