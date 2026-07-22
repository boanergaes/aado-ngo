export type MediaType = 'photo' | 'video'

export interface MediaItem {
  id: string
  title: string
  type: MediaType
  category: 'success-story' | 'community-event' | 'field-work' | 'training'
  date: string
  description: string
  thumbnailUrl?: string
  mediaUrl?: string
  isPlaceholder?: boolean
}

export const mediaCategoryLabels: Record<MediaItem['category'], string> = {
  'success-story': 'Success Stories',
  'community-event': 'Community Events',
  'field-work': 'Field Work',
  training: 'Trainings & Workshops',
}

export const mediaItems: MediaItem[] = [
  {
    id: 'registration-ceremony',
    title: 'AADO Registration Milestone',
    type: 'photo',
    category: 'community-event',
    date: '2026-02-10',
    description:
      'Commemorating AADO official registration with the Ethiopian Civil Society Authority (Certificate No. 7835).',
    isPlaceholder: true,
  },
  {
    id: 'community-meeting',
    title: '[PLACEHOLDER: Community Consultation — Dolo Bay]',
    type: 'photo',
    category: 'community-event',
    date: '2026-03-15',
    description:
      '[PLACEHOLDER: Community members participating in program planning consultation.]',
    isPlaceholder: true,
  },
  {
    id: 'field-assessment',
    title: '[PLACEHOLDER: Field Assessment — Livelihoods Program]',
    type: 'photo',
    category: 'field-work',
    date: '2026-04-01',
    description:
      '[PLACEHOLDER: AADO team conducting livelihoods assessment in target communities.]',
    isPlaceholder: true,
  },
  {
    id: 'wash-training-video',
    title: '[PLACEHOLDER: WASH Hygiene Promotion — Community Training]',
    type: 'video',
    category: 'training',
    date: '2026-04-20',
    description:
      '[PLACEHOLDER: Video documentation of WASH hygiene promotion training session.]',
    isPlaceholder: true,
  },
  {
    id: 'success-story-photo',
    title: '[PLACEHOLDER: Livelihoods Success — Beneficiary Story]',
    type: 'photo',
    category: 'success-story',
    date: '2026-05-01',
    description:
      '[PLACEHOLDER: Photo story showcasing livelihoods program impact on a beneficiary household.]',
    isPlaceholder: true,
  },
  {
    id: 'youth-workshop',
    title: '[PLACEHOLDER: Youth Skills Development Workshop]',
    type: 'video',
    category: 'training',
    date: '2026-05-15',
    description:
      '[PLACEHOLDER: Video highlights from youth vocational skills training workshop.]',
    isPlaceholder: true,
  },
]
