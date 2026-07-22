import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderWrapper } from '@/components/ui/PlaceholderBadge'
import { newsCategoryLabels, newsItems, type NewsCategory } from '@/data/news'

const categories: (NewsCategory | 'all')[] = [
  'all',
  'success-story',
  'field-update',
  'press-release',
  'workshop',
  'training',
  'conference',
  'emergency-response',
]

export function NewsEventsPage() {
  const [filter, setFilter] = useState<NewsCategory | 'all'>('all')

  const filtered =
    filter === 'all' ? newsItems : newsItems.filter((item) => item.category === filter)

  return (
    <>
      <PageHero
        title="News & Events"
        subtitle="Success stories, field updates, press releases, and more"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Resources', to: '/news-events' },
          { label: 'News & Events' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Latest News & Events"
            subtitle="Stay updated on AADO's humanitarian and development work"
          />

          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === cat
                    ? 'bg-aado-primary text-white'
                    : 'bg-aado-surface text-aado-muted hover:bg-aado-primary/10'
                }`}
              >
                {cat === 'all' ? 'All' : newsCategoryLabels[cat]}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <PlaceholderWrapper key={item.id} isPlaceholder={item.isPlaceholder}>
                <article className="card flex h-full flex-col">
                  <span className="inline-flex w-fit rounded-full bg-aado-primary/10 px-3 py-1 text-xs font-semibold text-aado-primary">
                    {newsCategoryLabels[item.category]}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-aado-primary-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-1 text-sm text-aado-muted">
                    <Calendar className="h-4 w-4" />
                    {new Date(item.date).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-aado-muted">
                    {item.excerpt}
                  </p>
                  <p className="mt-4 line-clamp-4 text-sm text-aado-muted">{item.content}</p>
                </article>
              </PlaceholderWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
