export type PublicationType =
  | 'annual-report'
  | 'strategic-plan'
  | 'policy-brief'
  | 'research'
  | 'assessment'
  | 'evaluation'
  | 'case-study'
  | 'success-story'
  | 'newsletter'

export interface Publication {
  id: string
  title: string
  type: PublicationType
  year: string
  description: string
  fileUrl?: string
  isPlaceholder?: boolean
}

export const publicationTypeLabels: Record<PublicationType, string> = {
  'annual-report': 'Annual Reports',
  'strategic-plan': 'Strategic Plans',
  'policy-brief': 'Policy Briefs',
  research: 'Research',
  assessment: 'Assessments',
  evaluation: 'Evaluation Reports',
  'case-study': 'Case Studies',
  'success-story': 'Success Stories',
  newsletter: 'Newsletters',
}

export const publications: Publication[] = [
  {
    id: 'strategic-plan-2026',
    title: '[PLACEHOLDER: AADO Strategic Plan 2026–2030]',
    type: 'strategic-plan',
    year: '2026',
    description:
      '[PLACEHOLDER: Organizational strategic plan outlining AADO priorities, geographic focus, and programmatic approach for 2026–2030.]',
    fileUrl: '[PLACEHOLDER: /publications/aado-strategic-plan-2026-2030.pdf]',
    isPlaceholder: true,
  },
  {
    id: 'annual-report-2026',
    title: '[PLACEHOLDER: AADO Annual Report 2026]',
    type: 'annual-report',
    year: '2026',
    description:
      '[PLACEHOLDER: Comprehensive annual report covering programs, finances, impact, and organizational milestones.]',
    fileUrl: '[PLACEHOLDER: /publications/aado-annual-report-2026.pdf]',
    isPlaceholder: true,
  },
  {
    id: 'needs-assessment-somali',
    title: '[PLACEHOLDER: Needs Assessment — Somali Region Borderland Communities]',
    type: 'assessment',
    year: '2026',
    description:
      '[PLACEHOLDER: Baseline needs assessment identifying priority humanitarian and development needs in target communities.]',
    fileUrl: '[PLACEHOLDER: /publications/somali-region-needs-assessment-2026.pdf]',
    isPlaceholder: true,
  },
  {
    id: 'policy-brief-cva',
    title: '[PLACEHOLDER: Policy Brief — Cash and Voucher Assistance in Cross-Border Contexts]',
    type: 'policy-brief',
    year: '2026',
    description:
      '[PLACEHOLDER: Policy brief on effective CVA programming in Ethiopia–Somalia–Kenya borderland areas.]',
    fileUrl: '[PLACEHOLDER: /publications/policy-brief-cva-cross-border.pdf]',
    isPlaceholder: true,
  },
  {
    id: 'newsletter-q1-2026',
    title: '[PLACEHOLDER: AADO Newsletter — Q1 2026]',
    type: 'newsletter',
    year: '2026',
    description:
      '[PLACEHOLDER: Quarterly newsletter featuring program updates, team highlights, and community stories.]',
    fileUrl: '[PLACEHOLDER: /publications/newsletter-q1-2026.pdf]',
    isPlaceholder: true,
  },
  {
    id: 'case-study-youth',
    title: '[PLACEHOLDER: Case Study — Youth-Led Enterprise Development]',
    type: 'case-study',
    year: '2026',
    description:
      '[PLACEHOLDER: Case study documenting youth entrepreneurship outcomes from AADO livelihoods programming.]',
    fileUrl: '[PLACEHOLDER: /publications/case-study-youth-enterprise.pdf]',
    isPlaceholder: true,
  },
]
