import { useState } from 'react'
import { Calendar, Image, Play } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderWrapper } from '@/components/ui/PlaceholderBadge'
import { mediaCategoryLabels, mediaItems, type MediaItem } from '@/data/media'

type FilterType = MediaItem['category'] | MediaItem['type'] | 'all'

export function MediaGalleryPage() {
  const [filter, setFilter] = useState<FilterType>('all')

  const filtered = mediaItems.filter((item) => {
    if (filter === 'all') return true
    if (filter === 'photo' || filter === 'video') return item.type === filter
    return item.category === filter
  })

  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All Media' },
    { value: 'photo', label: 'Photos' },
    { value: 'video', label: 'Videos' },
    { value: 'success-story', label: 'Success Stories' },
    { value: 'community-event', label: 'Community Events' },
    { value: 'field-work', label: 'Field Work' },
    { value: 'training', label: 'Trainings' },
  ]

  return (
    <>
      <PageHero
        title="Media Gallery"
        subtitle="Photos, videos, success stories, and community events"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Resources', to: '/media-gallery' },
          { label: 'Media Gallery' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Gallery"
            subtitle="Visual stories from the field and our communities"
            centered
          />

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {filters.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === value
                    ? 'bg-aado-primary text-white'
                    : 'bg-aado-surface text-aado-muted hover:bg-aado-primary/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <PlaceholderWrapper key={item.id} isPlaceholder={item.isPlaceholder}>
                <article className="card overflow-hidden p-0">
                  <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-aado-primary/10 to-aado-accent/10">
                    {item.type === 'video' ? (
                      <Play className="h-12 w-12 text-aado-primary/50" />
                    ) : (
                      <Image className="h-12 w-12 text-aado-primary/50" />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-aado-primary-dark">
                      {item.type === 'video' ? 'Video' : 'Photo'}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-aado-accent">
                      {mediaCategoryLabels[item.category]}
                    </span>
                    <h3 className="mt-1 font-semibold text-aado-primary-dark">
                      {item.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-aado-muted">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(item.date).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="mt-2 text-sm text-aado-muted">{item.description}</p>
                  </div>
                </article>
              </PlaceholderWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
