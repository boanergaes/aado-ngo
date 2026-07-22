export type CareerType = 'job' | 'consultancy' | 'internship' | 'volunteer'

export interface CareerOpportunity {
  id: string
  title: string
  type: CareerType
  location: string
  deadline: string
  description: string
  requirements: string[]
  isPlaceholder?: boolean
}

export const careerTypeLabels: Record<CareerType, string> = {
  job: 'Job Vacancies',
  consultancy: 'Consultancy Opportunities',
  internship: 'Internship Opportunities',
  volunteer: 'Volunteer Opportunities',
}

export const careerOpportunities: CareerOpportunity[] = [
  {
    id: 'program-manager',
    title: '[PLACEHOLDER: Program Manager — Humanitarian Response]',
    type: 'job',
    location: 'Dolo Bay District, Somali Region, Ethiopia',
    deadline: '[PLACEHOLDER: Application deadline]',
    description:
      '[PLACEHOLDER: Lead the design and implementation of AADO humanitarian response programs in the Somali Region, ensuring quality, accountability, and community participation.]',
    requirements: [
      "[PLACEHOLDER: Master's degree in humanitarian studies, development, or related field]",
      '[PLACEHOLDER: Minimum 5 years experience in humanitarian program management]',
      '[PLACEHOLDER: Fluency in English; Somali language an asset]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'me-consultant',
    title: '[PLACEHOLDER: Monitoring & Evaluation Consultant]',
    type: 'consultancy',
    location: 'Remote / Dolo Bay, Ethiopia',
    deadline: '[PLACEHOLDER: Application deadline]',
    description:
      '[PLACEHOLDER: Develop M&E frameworks and conduct baseline assessments for AADO programs.]',
    requirements: [
      '[PLACEHOLDER: Proven experience in M&E for NGO programs]',
      '[PLACEHOLDER: Strong data analysis and reporting skills]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'communications-intern',
    title: '[PLACEHOLDER: Communications Intern]',
    type: 'internship',
    location: 'Dolo Bay District, Somali Region, Ethiopia',
    deadline: '[PLACEHOLDER: Application deadline]',
    description:
      '[PLACEHOLDER: Support AADO communications team with content creation, social media, and documentation of field activities.]',
    requirements: [
      '[PLACEHOLDER: Currently enrolled in communications, journalism, or related program]',
      '[PLACEHOLDER: Strong writing skills in English]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'community-volunteer',
    title: '[PLACEHOLDER: Community Outreach Volunteer]',
    type: 'volunteer',
    location: 'Somali Regional State, Ethiopia',
    deadline: 'Rolling',
    description:
      '[PLACEHOLDER: Support community engagement activities, awareness campaigns, and local event coordination for AADO programs.]',
    requirements: [
      '[PLACEHOLDER: Commitment of at least 10 hours per month]',
      '[PLACEHOLDER: Residency in target communities preferred]',
    ],
    isPlaceholder: true,
  },
]
