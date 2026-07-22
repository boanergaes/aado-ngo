export interface Program {
  id: string
  title: string
  description: string
  icon: string
}

export const programsIntro = `At Access Aid and Development Organization (AADO), we design and implement integrated humanitarian and development programs that save lives, strengthen resilience, and create sustainable opportunities for vulnerable communities. Our interventions are community-driven, inclusive, and evidence-based, addressing both immediate needs and long-term development challenges.`

export const programs: Program[] = [
  {
    id: 'humanitarian-response',
    title: 'Humanitarian Response',
    description:
      'We provide timely, life-saving assistance to communities affected by conflict, displacement, drought, floods, and other emergencies. Our emergency interventions include food assistance, cash and voucher assistance, emergency shelter, non-food items, water, sanitation and hygiene (WASH), and early recovery support to help families restore their lives and livelihoods.',
    icon: 'heart-handshake',
  },
  {
    id: 'food-security',
    title: 'Food Security and Livelihoods',
    description:
      'We support vulnerable households to improve food security and increase incomes through climate-smart agriculture, livestock development, irrigation, market systems development, entrepreneurship, vocational skills, and income-generating activities. Our goal is to promote sustainable livelihoods and reduce dependency on humanitarian assistance.',
    icon: 'wheat',
  },
  {
    id: 'cva',
    title: 'Cash and Voucher Assistance (CVA)',
    description:
      'AADO delivers safe, accountable, and dignified cash and voucher assistance to enable vulnerable households to meet their essential needs. We promote market-based approaches, financial inclusion, digital payment solutions, and link cash assistance with complementary services that strengthen resilience and support long-term recovery.',
    icon: 'banknote',
  },
  {
    id: 'climate-adaptation',
    title: 'Climate Change Adaptation and Disaster Risk Reduction',
    description:
      'We help communities build resilience to climate change and disasters through climate-smart agriculture, natural resource management, environmental restoration, early warning systems, disaster preparedness, and community-based disaster risk reduction initiatives.',
    icon: 'cloud-sun',
  },
  {
    id: 'health-nutrition',
    title: 'Health and Nutrition',
    description:
      'We work to improve the health and nutritional status of women, children, and vulnerable populations by promoting primary healthcare, maternal and child health, nutrition-sensitive interventions, disease prevention, health education, and community-based nutrition programs.',
    icon: 'heart-pulse',
  },
  {
    id: 'wash',
    title: 'Water, Sanitation and Hygiene (WASH)',
    description:
      'We improve access to safe drinking water, sanitation facilities, and hygiene services through the construction and rehabilitation of water systems, sanitation infrastructure, hygiene promotion, and community-led approaches to preventing waterborne diseases.',
    icon: 'droplets',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'We support equitable access to quality education by improving learning environments, promoting school enrolment and retention, strengthening teacher capacity, and providing education support during emergencies to ensure children can continue learning.',
    icon: 'graduation-cap',
  },
  {
    id: 'child-protection',
    title: 'Child Protection',
    description:
      "We are committed to safeguarding children's rights by strengthening child protection systems, preventing violence, abuse, exploitation, and neglect, and ensuring that children have access to safe environments, psychosocial support, and essential protection services.",
    icon: 'shield',
  },
  {
    id: 'gender-equality',
    title: "Gender Equality and Women's Empowerment",
    description:
      "AADO promotes gender equality by enhancing women's leadership, economic empowerment, access to resources, and participation in decision-making. We work to prevent gender-based violence and create inclusive opportunities for women and girls.",
    icon: 'users',
  },
  {
    id: 'youth-empowerment',
    title: 'Youth Empowerment and Employment',
    description:
      "As a youth-led organization, we invest in young people's potential by providing vocational training, entrepreneurship support, business development services, leadership development, life skills, and employment opportunities.",
    icon: 'sparkles',
  },
  {
    id: 'social-protection',
    title: 'Social Protection and Community Resilience',
    description:
      'We strengthen social protection systems by supporting vulnerable households through integrated approaches that combine humanitarian assistance, livelihood recovery, capacity building, and linkages to government and community services.',
    icon: 'landmark',
  },
  {
    id: 'institutional-capacity',
    title: 'Institutional Capacity Development',
    description:
      'We build the capacity of community institutions, civil society organizations, local governments, and community-based groups through training, technical assistance, organizational development, and knowledge sharing to promote sustainable and locally led development.',
    icon: 'building-2',
  },
  {
    id: 'research-innovation',
    title: 'Research, Innovation, and Knowledge Management',
    description:
      'We promote evidence-based programming by conducting research, assessments, monitoring and evaluation, operational learning, and innovation. We use data and community feedback to continuously improve the quality, effectiveness, and impact of our programs.',
    icon: 'lightbulb',
  },
]
