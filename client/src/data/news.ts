export type NewsCategory =
  | 'success-story'
  | 'field-update'
  | 'press-release'
  | 'workshop'
  | 'training'
  | 'conference'
  | 'emergency-response'

export interface NewsItem {
  id: string
  title: string
  category: NewsCategory
  date: string
  excerpt: string
  content: string
  isPlaceholder?: boolean
}

export const newsCategoryLabels: Record<NewsCategory, string> = {
  'success-story': 'Success Stories',
  'field-update': 'Field Updates',
  'press-release': 'Press Releases',
  workshop: 'Workshops',
  training: 'Trainings',
  conference: 'Conferences',
  'emergency-response': 'Emergency Responses',
}

export const newsItems: NewsItem[] = [
  {
    id: 'aado-launch',
    title: 'AADO Officially Registered with Ethiopian Civil Society Authority',
    category: 'press-release',
    date: '2026-02-10',
    excerpt:
      'Access Aid and Development Organization receives Certificate No. 7835, marking its official registration as a non-governmental organization in Ethiopia.',
    content:
      'Access Aid and Development Organization (AADO) was officially registered as a non-governmental organization in Ethiopia on 10 February 2026 under Certificate No. 7835 issued by the Ethiopian Civil Society Authority. This milestone enables AADO to expand its humanitarian and development work in the Somali Region and beyond.',
    isPlaceholder: false,
  },
  {
    id: 'community-consultation',
    title: '[PLACEHOLDER: Community Consultation Held in Dolo Bay District]',
    category: 'field-update',
    date: '2026-03-15',
    excerpt:
      '[PLACEHOLDER: Brief summary of community consultation activities and participant feedback.]',
    content:
      '[PLACEHOLDER: Full field update describing community consultation outcomes, priorities identified by community members, and next steps for program design.]',
    isPlaceholder: true,
  },
  {
    id: 'success-story-livelihoods',
    title: '[PLACEHOLDER: From Vulnerability to Opportunity — A Livelihoods Success Story]',
    category: 'success-story',
    date: '2026-04-01',
    excerpt:
      '[PLACEHOLDER: Short narrative about a beneficiary household improving food security through AADO livelihoods support.]',
    content:
      '[PLACEHOLDER: Detailed success story with quotes, before/after context, and program linkage.]',
    isPlaceholder: true,
  },
  {
    id: 'wash-training',
    title: '[PLACEHOLDER: WASH Hygiene Promotion Training for Community Health Workers]',
    category: 'training',
    date: '2026-04-20',
    excerpt:
      '[PLACEHOLDER: Summary of WASH training session including number of participants and key topics covered.]',
    content:
      '[PLACEHOLDER: Full description of the training event, curriculum, and expected community impact.]',
    isPlaceholder: true,
  },
  {
    id: 'emergency-preparedness',
    title: '[PLACEHOLDER: Emergency Preparedness Workshop — Somali Region]',
    category: 'workshop',
    date: '2026-05-10',
    excerpt:
      '[PLACEHOLDER: Overview of emergency preparedness workshop with local partners and community leaders.]',
    content:
      '[PLACEHOLDER: Detailed workshop report including participants, outcomes, and follow-up actions.]',
    isPlaceholder: true,
  },
  {
    id: 'horn-africa-conference',
    title: '[PLACEHOLDER: Cross-Border Resilience Conference — Horn of Africa]',
    category: 'conference',
    date: '2026-06-01',
    excerpt:
      '[PLACEHOLDER: AADO participation in regional conference on cross-border humanitarian coordination.]',
    content:
      '[PLACEHOLDER: Conference summary, key presentations, and partnership outcomes.]',
    isPlaceholder: true,
  },
  {
    id: 'drought-response',
    title: '[PLACEHOLDER: Drought Response — Emergency Assistance Deployment]',
    category: 'emergency-response',
    date: '2026-06-15',
    excerpt:
      '[PLACEHOLDER: Summary of AADO emergency response to drought-affected communities.]',
    content:
      '[PLACEHOLDER: Full emergency response update including scope, beneficiaries, and coordination with partners.]',
    isPlaceholder: true,
  },
]
