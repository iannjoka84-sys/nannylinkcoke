/** Locked avatars get a neutral silhouette; the real photo URL is never sent. */
export function Avatar({ src, alt, size = 'md' }: { src?: string | null; alt: string; size?: 'md' | 'lg' }) {
  const dims = size === 'lg' ? 'size-32 sm:size-40' : 'size-full'
  if (src) {
    const w = size === 'lg' ? 320 : 480
    return <img src={`/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&h=${w}&fit=cover&fm=webp`} alt={alt} className={`${dims} object-cover`} loading="lazy" />
  }
  return (
    <div className={`${dims} grid place-items-center bg-gradient-to-br from-teal-100 via-navy-100 to-teal-50`} aria-hidden={alt ? undefined : true}>
      <svg viewBox="0 0 64 64" className="w-2/5 text-navy-700/35" fill="currentColor" aria-hidden="true">
        <circle cx="32" cy="22" r="12" /><path d="M8 60c2-13 12-20 24-20s22 7 24 20Z" />
      </svg>
    </div>
  )
}
