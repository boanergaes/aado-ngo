import { homeContent } from '@/data/organization'

export interface HeroSlide {
  id: string
  image: string
  imageAlt: string
  imagePosition?: string
  eyebrow: string
  title: string
  subtitle: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'welcome',
    image: '/hero-img-1.webp',
    imageAlt: 'Community members supported by AADO humanitarian programs',
    eyebrow: 'Access Aid and Development Organization',
    title: homeContent.hero.title,
    subtitle: homeContent.hero.subtitle,
    primaryCta: { label: 'Get Involved', to: '/get-involved' },
    secondaryCta: { label: 'Learn About Us', to: '/about' },
  },
  {
    id: 'mission',
    image: '/hero-img-2.jpg',
    imageAlt: 'AADO field work supporting vulnerable communities in the Somali Region',
    imagePosition: 'center 12%',
    eyebrow: 'Humanitarian Action & Development',
    title: 'Empowering Vulnerable Communities Across Ethiopia',
    subtitle:
      'We deliver humanitarian assistance and sustainable development alongside communities, partners, and local institutions across Ethiopia.',
    primaryCta: { label: 'What We Do', to: '/programs' },
    secondaryCta: { label: 'Our Impact', to: '/impact' },
  },
  {
    id: 'vision',
    image: '/hero-img-3.jpg',
    imageAlt: 'Partners and communities building resilience together with AADO',
    eyebrow: 'Relief to Resilience',
    title: 'Building Pathways from Vulnerability to Opportunity',
    subtitle:
      'Together with our partners, we build pathways from relief to resilience and from vulnerability to opportunity.',
    primaryCta: { label: 'Donate', to: '/get-involved#donate' },
    secondaryCta: { label: 'Partner With Us', to: '/get-involved#partner' },
  },
]

export const heroIntervalMs = 5000
