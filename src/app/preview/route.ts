import { NextResponse, type NextRequest } from 'next/server'
import { PREVIEW_COOKIE, PREVIEW_MODES, type PreviewMode } from '@/lib/viewer'

// Switches the product-preview viewer. The cookie is httpOnly and read only on
// the server, which decides what data each page receives.
export async function POST(req: NextRequest) {
  const form = await req.formData()
  const as = String(form.get('as') ?? 'visitor') as PreviewMode
  const back = req.headers.get('referer')
  const target = back && new URL(back).origin === req.nextUrl.origin ? back : new URL('/', req.url).toString()
  const res = NextResponse.redirect(target, 303)
  if (PREVIEW_MODES.includes(as) && as !== 'visitor') {
    res.cookies.set(PREVIEW_COOKIE, as, { httpOnly: true, sameSite: 'lax', secure: req.nextUrl.protocol === 'https:', path: '/', maxAge: 60 * 60 * 24 })
  } else {
    res.cookies.delete(PREVIEW_COOKIE)
  }
  return res
}
