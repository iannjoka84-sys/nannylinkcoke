type P = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24' } as const

export const LockIcon = ({ className = 'size-5' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15.5" r="1.2" fill="currentColor" /></svg>
)
export const ShieldIcon = ({ className = 'size-5' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m9 12 2 2 4-4" /></svg>
)
export const CheckIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
)
export const PinIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>
)
export const SearchIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
)
export const ClockIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
)
export const PhoneIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" /></svg>
)
export const MailIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
)
export const ChatIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><path d="M5 18.5V6.5A2 2 0 0 1 7 4.5h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3Z" /></svg>
)
export const HeartIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" /></svg>
)
export const ArrowIcon = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className} aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
)
