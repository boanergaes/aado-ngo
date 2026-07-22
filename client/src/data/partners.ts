export type PartnerType = 'donor' | 'implementing' | 'government' | 'private-sector' | 'community'

export interface Partner {
  id: string
  name: string
  type: PartnerType
  description: string
  logoUrl?: string
  isPlaceholder?: boolean
}

export const partnerTypeLabels: Record<PartnerType, string> = {
  donor: 'Donors',
  implementing: 'Implementing Partners',
  government: 'Government Partners',
  'private-sector': 'Private Sector',
  community: 'Community Partners',
}

export const partners: Partner[] = [
  {
    id: 'ethiopian-csa',
    name: 'Ethiopian Civil Society Authority',
    type: 'government',
    description:
      'Regulatory authority under which AADO is registered (Certificate No. 7835, 10 February 2026).',
    isPlaceholder: false,
  },
  {
    id: 'somali-regional-gov',
    name: '[PLACEHOLDER: Somali Regional State Government]',
    type: 'government',
    description:
      '[PLACEHOLDER: Description of partnership with regional government institutions for program coordination and service delivery.]',
    isPlaceholder: true,
  },
  {
    id: 'donor-1',
    name: '[PLACEHOLDER: International Donor Agency]',
    type: 'donor',
    description:
      '[PLACEHOLDER: Description of donor partnership, funding areas, and shared objectives.]',
    isPlaceholder: true,
  },
  {
    id: 'ingo-partner',
    name: '[PLACEHOLDER: International NGO Partner]',
    type: 'implementing',
    description:
      '[PLACEHOLDER: Description of implementing partnership for joint humanitarian and development programming.]',
    isPlaceholder: true,
  },
  {
    id: 'local-cso',
    name: '[PLACEHOLDER: Local Civil Society Organization]',
    type: 'community',
    description:
      '[PLACEHOLDER: Description of community-based partnership for locally led development initiatives.]',
    isPlaceholder: true,
  },
  {
    id: 'private-sector',
    name: '[PLACEHOLDER: Private Sector Partner]',
    type: 'private-sector',
    description:
      '[PLACEHOLDER: Description of private sector collaboration for market-based livelihoods and employment.]',
    isPlaceholder: true,
  },
]
