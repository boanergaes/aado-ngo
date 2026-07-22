import { useState } from 'react'
import { Download, FileText } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { isPlaceholder, PlaceholderWrapper } from '@/components/ui/PlaceholderBadge'
import {
  publicationTypeLabels,
  publications,
  type PublicationType,
} from '@/data/publications'

const types: (PublicationType | 'all')[] = [
  'all',
  'annual-report',
  'strategic-plan',
  'policy-brief',
  'research',
  'assessment',
  'evaluation',
  'case-study',
  'success-story',
  'newsletter',
]

export function PublicationsPage() {
  const [filter, setFilter] = useState<PublicationType | 'all'>('all')

  const filtered =
    filter === 'all'
      ? publications
      : publications.filter((pub) => pub.type === filter)

  return (
    <>
      <PageHero
        title="Publications"
        subtitle="Downloadable resources including reports, plans, and research"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Resources', to: '/publications' },
          { label: 'Publications' },
        ]}
      />

      <section className="section-padding">
        <div className="container-aado">
          <SectionHeading
            title="Resources & Publications"
            subtitle="Annual reports, strategic plans, policy briefs, research, and more"
          />

          <div className="mb-8 flex flex-wrap gap-2">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === type
                    ? 'bg-aado-primary text-white'
                    : 'bg-aado-surface text-aado-muted hover:bg-aado-primary/10'
                }`}
              >
                {type === 'all' ? 'All' : publicationTypeLabels[type]}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.map((pub) => (
              <PlaceholderWrapper key={pub.id} isPlaceholder={pub.isPlaceholder}>
                <article className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-aado-primary/10">
                      <FileText className="h-6 w-6 text-aado-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-aado-accent">
                        {publicationTypeLabels[pub.type]} · {pub.year}
                      </span>
                      <h3 className="mt-1 font-semibold text-aado-primary-dark">
                        {pub.title}
                      </h3>
                      <p className="mt-1 text-sm text-aado-muted">{pub.description}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-outline shrink-0 gap-2"
                    disabled={!pub.fileUrl || isPlaceholder(pub.fileUrl ?? '')}
                    title={
                      isPlaceholder(pub.fileUrl ?? '')
                        ? 'File not yet available'
                        : 'Download publication'
                    }
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </button>
                </article>
              </PlaceholderWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
