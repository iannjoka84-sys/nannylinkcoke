// Stubbed demo data for the product surface. Every page reads from this module
// through `access.ts`, so later milestones can swap it for Netlify Database
// queries without touching the UI.

export type Category = 'Nanny' | 'Babysitter' | 'House manager' | 'Caregiver'
export type EmploymentType = 'Full-time' | 'Part-time' | 'Live-in' | 'Live-out'
export type Verification = 'not_submitted' | 'pending' | 'verified' | 'rejected' | 'expired'
export type Availability = 'Available now' | 'Available soon' | 'Not available'

export interface NannyRecord {
  id: string
  displayName: string
  category: Category
  county: string
  town: string
  preferredLocations: string[]
  years: number
  bio: string
  ageGroups: string[]
  skills: string[]
  languages: string[]
  education: string
  employmentTypes: EmploymentType[]
  salaryKes: number
  availability: Availability
  startDate: string
  photo: string | null
  gallery: string[]
  history: { role: string; household: string; period: string }[]
  verification: Verification
  phone: string
  email: string
  completion: number
  updatedAt: string
}

export interface JobRecord {
  id: string
  title: string
  category: Category
  employmentType: EmploymentType
  county: string
  town: string
  householdName: string
  intro: string
  description: string
  requirements: string[]
  skills: string[]
  minYears: number
  salaryMinKes: number
  salaryMaxKes: number
  schedule: string
  startDate: string
  verification: Verification
  phone: string
  email: string
  postedAt: string
  applicants: number
}

export const COUNTIES = ['Nairobi', 'Kiambu', 'Mombasa', 'Nakuru', 'Kisumu', 'Machakos', 'Kajiado', 'Uasin Gishu']
export const CATEGORIES: Category[] = ['Nanny', 'Babysitter', 'House manager', 'Caregiver']
export const EMPLOYMENT_TYPES: EmploymentType[] = ['Full-time', 'Part-time', 'Live-in', 'Live-out']
export const SKILLS = ['Childcare', 'Cooking', 'Cleaning', 'First aid', 'Laundry', 'Homework help', 'Newborn care', 'Elderly care', 'Special needs', 'Driving']

export const NANNIES: NannyRecord[] = [
  {
    id: 'nl-7k2m', displayName: 'Grace Wanjiru', category: 'Nanny', county: 'Nairobi', town: 'Kilimani',
    preferredLocations: ['Kilimani', 'Lavington', 'Kileleshwa'], years: 8,
    bio: 'Patient, organised nanny with eight years caring for toddlers and school-age children. I plan daily routines around play, reading and rest, and keep parents updated with short notes every evening.',
    ageGroups: ['Toddlers (1–3)', 'Pre-school (3–5)', 'School age (6–12)'], skills: ['Childcare', 'Cooking', 'First aid', 'Homework help'],
    languages: ['English', 'Kiswahili', 'Kikuyu'], education: 'KCSE; Red Cross Paediatric First Aid (2024); ECDE certificate',
    employmentTypes: ['Full-time', 'Live-out'], salaryKes: 28000, availability: 'Available now', startDate: '2026-11-01',
    photo: '/img/nanny-1.png', gallery: ['/img/hero.png', '/img/family.png'],
    history: [{ role: 'Nanny to two children', household: 'Private family, Lavington', period: '2021 – 2026' }, { role: 'Day-care assistant', household: 'Little Acorns ECDE, Kilimani', period: '2018 – 2021' }],
    verification: 'verified', phone: '+254 712 000 101', email: 'grace.w@example.co.ke', completion: 96, updatedAt: '2026-10-09',
  },
  {
    id: 'nl-3p9q', displayName: 'Achieng Otieno', category: 'Babysitter', county: 'Kisumu', town: 'Milimani',
    preferredLocations: ['Milimani', 'Tom Mboya'], years: 3,
    bio: 'Energetic babysitter available evenings and weekends. Comfortable with newborns and creative with games, crafts and outdoor play.',
    ageGroups: ['Newborns (0–1)', 'Toddlers (1–3)'], skills: ['Childcare', 'Newborn care', 'Laundry'],
    languages: ['English', 'Kiswahili', 'Dholuo'], education: 'Diploma in Early Childhood Education (ongoing)',
    employmentTypes: ['Part-time', 'Live-out'], salaryKes: 15000, availability: 'Available now', startDate: '2026-10-20',
    photo: '/img/nanny-2.png', gallery: [],
    history: [{ role: 'Weekend babysitter', household: 'Private family, Milimani', period: '2023 – 2026' }],
    verification: 'pending', phone: '+254 722 000 202', email: 'achieng.o@example.co.ke', completion: 78, updatedAt: '2026-10-11',
  },
  {
    id: 'nl-5r1t', displayName: 'Mary Nduta', category: 'House manager', county: 'Kiambu', town: 'Ruiru',
    preferredLocations: ['Ruiru', 'Thika Road', 'Runda'], years: 14,
    bio: 'Experienced house manager who runs busy households calmly: meal planning, budgets, cleaning schedules and supervising other staff. Excellent references from long placements.',
    ageGroups: ['School age (6–12)', 'Teenagers'], skills: ['Cooking', 'Cleaning', 'Laundry', 'Childcare', 'First aid'],
    languages: ['English', 'Kiswahili', 'Kikuyu'], education: 'Certificate in Food Production, Kenya Utalii College',
    employmentTypes: ['Full-time', 'Live-in'], salaryKes: 40000, availability: 'Available soon', startDate: '2026-12-01',
    photo: '/img/nanny-3.png', gallery: ['/img/family.png'],
    history: [{ role: 'House manager', household: 'Private family, Runda', period: '2016 – 2026' }, { role: 'Cook and housekeeper', household: 'Guest house, Limuru', period: '2012 – 2016' }],
    verification: 'verified', phone: '+254 733 000 303', email: 'mary.n@example.co.ke', completion: 100, updatedAt: '2026-10-02',
  },
  {
    id: 'nl-8w4z', displayName: 'Joseph Kiprop', category: 'Caregiver', county: 'Uasin Gishu', town: 'Eldoret',
    preferredLocations: ['Eldoret', 'Kapsoya'], years: 6,
    bio: 'Compassionate caregiver for elderly clients and adults with limited mobility. Trained in medication reminders, safe transfers and companionship care.',
    ageGroups: ['Elderly'], skills: ['Elderly care', 'First aid', 'Cooking', 'Driving'],
    languages: ['English', 'Kiswahili', 'Kalenjin'], education: 'Certificate in Community Health, KMTC',
    employmentTypes: ['Full-time', 'Live-in', 'Live-out'], salaryKes: 32000, availability: 'Available now', startDate: '2026-10-25',
    photo: '/img/nanny-4.png', gallery: [],
    history: [{ role: 'Home-based caregiver', household: 'Private client, Eldoret', period: '2020 – 2026' }],
    verification: 'verified', phone: '+254 744 000 404', email: 'joseph.k@example.co.ke', completion: 91, updatedAt: '2026-10-07',
  },
  {
    id: 'nl-2c6v', displayName: 'Fatuma Hassan', category: 'Nanny', county: 'Mombasa', town: 'Nyali',
    preferredLocations: ['Nyali', 'Bamburi', 'Shanzu'], years: 5,
    bio: 'Warm, reliable nanny experienced with twins and newborn routines. I cook healthy meals for children and help with early reading.',
    ageGroups: ['Newborns (0–1)', 'Toddlers (1–3)', 'Pre-school (3–5)'], skills: ['Childcare', 'Newborn care', 'Cooking'],
    languages: ['English', 'Kiswahili'], education: 'KCSE; St John Ambulance First Aid',
    employmentTypes: ['Full-time', 'Live-in'], salaryKes: 22000, availability: 'Available now', startDate: '2026-11-04',
    photo: null, gallery: [],
    history: [{ role: 'Nanny to twins', household: 'Private family, Nyali', period: '2021 – 2026' }],
    verification: 'verified', phone: '+254 755 000 505', email: 'fatuma.h@example.co.ke', completion: 84, updatedAt: '2026-10-10',
  },
  {
    id: 'nl-9d3f', displayName: 'Esther Chebet', category: 'Nanny', county: 'Nakuru', town: 'Milimani',
    preferredLocations: ['Nakuru town', 'Lanet'], years: 2,
    bio: 'Friendly and dependable nanny looking for a long-term live-out role with a young family.',
    ageGroups: ['Toddlers (1–3)', 'Pre-school (3–5)'], skills: ['Childcare', 'Cleaning', 'Laundry'],
    languages: ['English', 'Kiswahili'], education: 'KCSE',
    employmentTypes: ['Full-time', 'Live-out'], salaryKes: 16000, availability: 'Available now', startDate: '2026-10-18',
    photo: null, gallery: [],
    history: [{ role: 'Househelp and nanny', household: 'Private family, Lanet', period: '2024 – 2026' }],
    verification: 'not_submitted', phone: '+254 766 000 606', email: 'esther.c@example.co.ke', completion: 62, updatedAt: '2026-09-28',
  },
  {
    id: 'nl-4h8j', displayName: 'Lucy Mwende', category: 'Babysitter', county: 'Machakos', town: 'Athi River',
    preferredLocations: ['Athi River', 'Syokimau', 'Mlolongo'], years: 4,
    bio: 'After-school babysitter who helps with homework, school runs and evening routines. Calm with energetic children.',
    ageGroups: ['School age (6–12)'], skills: ['Childcare', 'Homework help', 'Cooking'],
    languages: ['English', 'Kiswahili', 'Kamba'], education: 'Certificate in Social Work',
    employmentTypes: ['Part-time', 'Live-out'], salaryKes: 14000, availability: 'Available soon', startDate: '2026-11-15',
    photo: null, gallery: [],
    history: [{ role: 'After-school sitter', household: 'Private family, Syokimau', period: '2022 – 2026' }],
    verification: 'pending', phone: '+254 777 000 707', email: 'lucy.m@example.co.ke', completion: 80, updatedAt: '2026-10-05',
  },
  {
    id: 'nl-6n5b', displayName: 'Ann Njeri', category: 'Caregiver', county: 'Nairobi', town: 'Karen',
    preferredLocations: ['Karen', 'Langata'], years: 10,
    bio: 'Special-needs caregiver with ten years of experience supporting children with autism and cerebral palsy alongside therapists and parents.',
    ageGroups: ['Pre-school (3–5)', 'School age (6–12)'], skills: ['Special needs', 'Childcare', 'First aid'],
    languages: ['English', 'Kiswahili'], education: 'Diploma in Special Needs Education, KISE',
    employmentTypes: ['Full-time', 'Live-out'], salaryKes: 38000, availability: 'Not available', startDate: '2027-01-10',
    photo: null, gallery: [],
    history: [{ role: 'Special-needs carer', household: 'Private family, Karen', period: '2019 – 2026' }],
    verification: 'verified', phone: '+254 788 000 808', email: 'ann.n@example.co.ke', completion: 94, updatedAt: '2026-09-30',
  },
  {
    id: 'nl-1x7y', displayName: 'Beatrice Atieno', category: 'House manager', county: 'Kajiado', town: 'Kitengela',
    preferredLocations: ['Kitengela', 'Ongata Rongai'], years: 9,
    bio: 'Organised house manager and cook. I keep homes running smoothly and enjoy preparing both Kenyan and continental meals.',
    ageGroups: ['School age (6–12)', 'Teenagers'], skills: ['Cooking', 'Cleaning', 'Laundry'],
    languages: ['English', 'Kiswahili', 'Dholuo'], education: 'Certificate in Housekeeping',
    employmentTypes: ['Full-time', 'Live-in'], salaryKes: 30000, availability: 'Available now', startDate: '2026-10-30',
    photo: null, gallery: [],
    history: [{ role: 'House manager', household: 'Private family, Kitengela', period: '2018 – 2026' }],
    verification: 'verified', phone: '+254 799 000 909', email: 'beatrice.a@example.co.ke', completion: 88, updatedAt: '2026-10-08',
  },
]

export const JOBS: JobRecord[] = [
  {
    id: 'jb-a1', title: 'Live-in nanny for two young children', category: 'Nanny', employmentType: 'Live-in', county: 'Nairobi', town: 'Lavington',
    householdName: 'The Mwangi household', intro: 'A family of four with a 2-year-old and a 5-year-old, both parents working full-time.',
    description: 'We are looking for a caring, experienced nanny to support our children’s daily routines, school drop-offs and light meal preparation. Private room with en-suite provided.',
    requirements: ['At least 3 years of childcare experience', 'Paediatric first aid certificate', 'Comfortable with a family dog'],
    skills: ['Childcare', 'Cooking', 'First aid'], minYears: 3, salaryMinKes: 25000, salaryMaxKes: 32000, schedule: 'Mon–Sat, one weekend off per month',
    startDate: '2026-11-01', verification: 'verified', phone: '+254 711 100 001', email: 'mwangi.family@example.co.ke', postedAt: '2026-10-10', applicants: 14,
  },
  {
    id: 'jb-b2', title: 'After-school babysitter (3pm – 7pm)', category: 'Babysitter', employmentType: 'Part-time', county: 'Kiambu', town: 'Kikuyu',
    householdName: 'Kamau family', intro: 'Busy professionals with a 7-year-old who loves football and reading.',
    description: 'Pick up from school, help with homework, prepare an early supper and keep things calm until we get home.',
    requirements: ['Homework help', 'Reliable and punctual'], skills: ['Childcare', 'Homework help'], minYears: 1,
    salaryMinKes: 12000, salaryMaxKes: 15000, schedule: 'Mon–Fri, 3pm – 7pm', startDate: '2026-10-27', verification: 'pending',
    phone: '+254 711 100 002', email: 'kamau.home@example.co.ke', postedAt: '2026-10-12', applicants: 6,
  },
  {
    id: 'jb-c3', title: 'Caregiver for elderly mother', category: 'Caregiver', employmentType: 'Live-in', county: 'Nakuru', town: 'Naivasha',
    householdName: 'Odhiambo family', intro: 'Our 78-year-old mother lives independently but needs daily support.',
    description: 'Companionship, medication reminders, mobility support and light cooking. A calm, patient person who enjoys conversation.',
    requirements: ['Elderly care experience', 'First aid'], skills: ['Elderly care', 'First aid', 'Cooking'], minYears: 4,
    salaryMinKes: 28000, salaryMaxKes: 35000, schedule: 'Live-in, two days off per week', startDate: '2026-11-10', verification: 'verified',
    phone: '+254 711 100 003', email: 'odhiambo.care@example.co.ke', postedAt: '2026-10-08', applicants: 9,
  },
  {
    id: 'jb-d4', title: 'House manager for a busy home', category: 'House manager', employmentType: 'Full-time', county: 'Nairobi', town: 'Runda',
    householdName: 'A Runda household', intro: 'Family of five with a large home and a gardener on staff.',
    description: 'Run the household: meal planning, shopping, cleaning schedules and coordinating staff. Confident cook preferred.',
    requirements: ['5+ years managing households', 'Strong references'], skills: ['Cooking', 'Cleaning', 'Laundry'], minYears: 5,
    salaryMinKes: 38000, salaryMaxKes: 45000, schedule: 'Mon–Fri, 7am – 5pm', startDate: '2026-12-01', verification: 'verified',
    phone: '+254 711 100 004', email: 'runda.home@example.co.ke', postedAt: '2026-10-05', applicants: 21,
  },
  {
    id: 'jb-e5', title: 'Newborn nanny for first-time parents', category: 'Nanny', employmentType: 'Live-out', county: 'Mombasa', town: 'Nyali',
    householdName: 'Ali family', intro: 'First-time parents expecting in November.',
    description: 'Support with newborn routines, feeding, bathing and sleep. Day shifts with occasional evenings.',
    requirements: ['Newborn care experience'], skills: ['Newborn care', 'Childcare'], minYears: 2,
    salaryMinKes: 20000, salaryMaxKes: 26000, schedule: 'Mon–Fri, 8am – 6pm', startDate: '2026-11-20', verification: 'not_submitted',
    phone: '+254 711 100 005', email: 'ali.family@example.co.ke', postedAt: '2026-10-11', applicants: 3,
  },
  {
    id: 'jb-f6', title: 'Special-needs carer for 6-year-old', category: 'Caregiver', employmentType: 'Full-time', county: 'Nairobi', town: 'Kileleshwa',
    householdName: 'Wekesa family', intro: 'Our son has autism and thrives with consistent, gentle routines.',
    description: 'Work alongside his therapists, support daily routines and accompany him to school two days a week.',
    requirements: ['Special-needs experience', 'Patience and consistency'], skills: ['Special needs', 'Childcare'], minYears: 3,
    salaryMinKes: 30000, salaryMaxKes: 40000, schedule: 'Mon–Fri, 7:30am – 4:30pm', startDate: '2026-11-03', verification: 'verified',
    phone: '+254 711 100 006', email: 'wekesa.home@example.co.ke', postedAt: '2026-10-09', applicants: 7,
  },
]

export interface Plan {
  id: string
  audience: 'employer' | 'job_seeker'
  name: string
  priceKes: number
  durationDays: number
  highlight?: boolean
  features: string[]
}

export const PLANS: Plan[] = [
  { id: 'emp-monthly', audience: 'employer', name: 'Monthly', priceKes: 1499, durationDays: 30, features: ['Unlock all caregiver profiles', 'View phone and email', 'Message up to 20 candidates', 'Post 1 active vacancy'] },
  { id: 'emp-quarterly', audience: 'employer', name: 'Quarterly', priceKes: 3499, durationDays: 90, highlight: true, features: ['Everything in Monthly', 'Unlimited messaging', 'Post 3 active vacancies', 'Shortlists and invitations'] },
  { id: 'emp-premium', audience: 'employer', name: 'Premium', priceKes: 5999, durationDays: 90, features: ['Everything in Quarterly', 'Unlimited vacancies', 'Featured job placement', 'Priority support'] },
  { id: 'js-monthly', audience: 'job_seeker', name: 'Monthly', priceKes: 299, durationDays: 30, features: ['Unlock employer profiles', 'Apply to unlimited jobs', 'Message employers'] },
  { id: 'js-quarterly', audience: 'job_seeker', name: 'Quarterly', priceKes: 699, durationDays: 90, highlight: true, features: ['Everything in Monthly', 'Profile boost in search', 'Job alerts by SMS'] },
  { id: 'js-premium', audience: 'job_seeker', name: 'Premium', priceKes: 999, durationDays: 90, features: ['Everything in Quarterly', 'Featured profile badge', 'Priority verification review'] },
]

export function planById(id: string) {
  return PLANS.find((p) => p.id === id)
}

export function lowestPrice(audience: Plan['audience']) {
  return Math.min(...PLANS.filter((p) => p.audience === audience).map((p) => p.priceKes))
}
