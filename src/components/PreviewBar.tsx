import { getViewer, previewModeOf } from '@/lib/viewer'

const MODES = [
  { id: 'visitor', label: 'Visitor (no subscription)' },
  { id: 'employer', label: 'Subscribed employer' },
  { id: 'job_seeker', label: 'Subscribed job seeker' },
] as const

/** Product-preview switcher. Removed once real accounts and payments ship (see PLAN.md). */
export async function PreviewBar() {
  const mode = previewModeOf(await getViewer())
  return (
    <div className="bg-navy-950 text-xs text-white/75">
      <div className="container-x flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2">
        <span className="font-semibold text-teal-500">Product preview</span>
        <span className="hidden sm:inline">View the site as:</span>
        <form action="/preview" method="post" className="flex flex-wrap gap-1.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              name="as"
              value={m.id}
              aria-pressed={mode === m.id}
              className={`rounded-full px-2.5 py-1 transition ${mode === m.id ? 'bg-teal-600 text-white' : 'bg-white/10 hover:bg-white/20'}`}
            >
              {m.label}
            </button>
          ))}
        </form>
      </div>
    </div>
  )
}
