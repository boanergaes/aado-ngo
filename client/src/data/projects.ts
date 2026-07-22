export interface Project {
  id: string
  name: string
  donor: string
  budget?: string
  duration: string
  location: string
  objectives: string[]
  results: string[]
  isPlaceholder?: boolean
  imageUrl?: string
}

export const projects: Project[] = [
  {
    id: 'emergency-food-assistance',
    name: '[PLACEHOLDER: Emergency Food Assistance Program — Dolo Bay]',
    donor: '[PLACEHOLDER: Donor name]',
    budget: '[PLACEHOLDER: Budget amount]',
    duration: '[PLACEHOLDER: Jan 2026 – Dec 2026]',
    location: 'Dolo Bay District, Liban Zone, Somali Region',
    objectives: [
      '[PLACEHOLDER: Provide emergency food assistance to drought-affected households]',
      '[PLACEHOLDER: Strengthen community-based early warning systems]',
    ],
    results: [
      '[PLACEHOLDER: Number of households reached]',
      '[PLACEHOLDER: Metric on food security improvement]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'wash-community-water',
    name: '[PLACEHOLDER: Community Water & Sanitation Project]',
    donor: '[PLACEHOLDER: Donor name]',
    budget: '[PLACEHOLDER: Budget amount]',
    duration: '[PLACEHOLDER: Mar 2026 – Feb 2027]',
    location: 'Somali Regional State, Ethiopia',
    objectives: [
      '[PLACEHOLDER: Improve access to safe drinking water]',
      '[PLACEHOLDER: Promote hygiene practices in target communities]',
    ],
    results: [
      '[PLACEHOLDER: Water points constructed/rehabilitated]',
      '[PLACEHOLDER: Households with improved sanitation access]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'youth-livelihoods',
    name: '[PLACEHOLDER: Youth Livelihoods & Skills Development]',
    donor: '[PLACEHOLDER: Donor name]',
    duration: '[PLACEHOLDER: Jun 2026 – May 2028]',
    location: 'Ethiopia–Somalia–Kenya borderland communities',
    objectives: [
      '[PLACEHOLDER: Provide vocational training for youth]',
      '[PLACEHOLDER: Support youth-led micro-enterprises]',
    ],
    results: [
      '[PLACEHOLDER: Youth trained and certified]',
      '[PLACEHOLDER: Businesses established or supported]',
    ],
    isPlaceholder: true,
  },
]
