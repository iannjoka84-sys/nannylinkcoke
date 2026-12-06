const FAQS = [
  ['Is it free to create a profile?', 'Yes. Families and caregivers can register and build a complete profile at no cost. A subscription is only needed to view complete profiles, see contact details and message other members.'],
  ['Why are profiles blurred?', 'To protect members’ privacy. Names, photos, contact details and work history are only released by our servers to members with an active, verified subscription — not just hidden on screen.'],
  ['How do I pay?', 'Choose a plan and pay with M-Pesa. You receive an STK Push prompt on your phone; your membership activates only once Safaricom confirms the payment to our servers.'],
  ['What does “Verified” mean?', 'Our team has reviewed the member’s identity document and, for caregivers, references. The badge only appears after those checks are complete, and verifications expire and are renewed periodically.'],
  ['Can I cancel?', 'Yes. Cancelling stops renewal; you keep access until the end of the period you have already paid for. See our refund policy for details.'],
  ['How is my data protected?', 'We follow Kenya’s Data Protection Act, 2019. Identity documents and references are stored privately, never shown on profiles, and accessed only by authorised reviewers.'],
]

export function Faq() {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {FAQS.map(([q, a]) => (
        <details key={q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {q}
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-teal-700 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy-700/80">{a}</p>
        </details>
      ))}
    </div>
  )
}
