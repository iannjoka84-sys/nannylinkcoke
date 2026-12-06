// Draft policy content. Must be reviewed by a qualified Kenyan advocate before launch.

export interface LegalDoc {
  title: string
  summary: string
  sections: { heading: string; body: string[] }[]
}

export const LEGAL: Record<string, LegalDoc> = {
  privacy: {
    title: 'Privacy policy',
    summary: 'How NannyLink Kenya collects, uses and protects personal data under the Data Protection Act, 2019.',
    sections: [
      { heading: 'Who we are', body: ['NannyLink Kenya operates an online marketplace connecting households with domestic workers. We act as a data controller for the personal data described here and intend to register with the Office of the Data Protection Commissioner (ODPC) before launch.'] },
      { heading: 'What we collect', body: ['Account data: name, email, phone number, county and town, role and consent records.', 'Profile data you choose to publish: photos, biography, experience, skills, languages, preferences and expected salary.', 'Verification data: identity documents and references. These are stored privately, are never shown on a profile, and are accessed only by authorised reviewers.', 'Payment data: M-Pesa transaction references, amounts and status. We never receive or store your M-Pesa PIN.'] },
      { heading: 'Why we use it', body: ['To provide the service you request (contract), to verify members and keep the platform safe (legitimate interest), to meet legal obligations, and — only where you opt in — for marketing (consent).'] },
      { heading: 'Children’s information', body: ['Households may describe the ages and needs of children in general terms only. Do not upload children’s photos, names or health records. We remove such content when we find it.'] },
      { heading: 'Who can see your data', body: ['Detailed profiles and contact details are shown only to members with an active, verified subscription of the relevant type. Our servers withhold protected fields from everyone else.'] },
      { heading: 'Your rights', body: ['You may access, correct, export or delete your data, object to processing, and withdraw consent at any time from your account settings or by emailing privacy@nannylink.co.ke. You may also complain to the ODPC.'] },
      { heading: 'Retention and security', body: ['We keep account data while your account is active and delete or anonymise it within 90 days of closure, except where we must retain payment records by law. Data is encrypted in transit and at rest, and access is logged.'] },
    ],
  },
  terms: {
    title: 'Terms of service',
    summary: 'The rules for using NannyLink Kenya as an employer or a job seeker.',
    sections: [
      { heading: 'Accounts', body: ['You must be 18 or older and provide accurate information. Each person may hold one account, and your role (Employer or Job Seeker) is fixed at registration.'] },
      { heading: 'Our role', body: ['NannyLink is a marketplace, not an employment agency or employer. Employment terms are agreed directly between members, who remain responsible for complying with Kenyan employment law, including minimum wage and NSSF/SHIF obligations.'] },
      { heading: 'Acceptable use', body: ['No harassment, discrimination, fraud, requests for upfront fees from job seekers, or sharing other members’ contact details outside the platform. We may suspend accounts that break these rules.'] },
      { heading: 'Verification', body: ['A Verified badge means we have reviewed the documents submitted. It is not a guarantee of character; always interview, check references and follow our safety guidelines.'] },
    ],
  },
  'subscription-terms': {
    title: 'Subscription terms',
    summary: 'How memberships, renewals and cancellations work.',
    sections: [
      { heading: 'Activation', body: ['A membership starts only after Safaricom confirms your M-Pesa payment to our servers. Initiating a payment prompt does not activate a membership.'] },
      { heading: 'Duration', body: ['Each plan lasts for the number of days shown at checkout. Access to protected profiles ends automatically at expiry unless you renew.'] },
      { heading: 'Cancellation', body: ['You may cancel at any time. Cancelling stops renewal; access continues until the end of the period already paid for.'] },
      { heading: 'Price changes', body: ['We may change prices for future periods with at least 14 days’ notice. Changes never affect a period you have already paid for.'] },
    ],
  },
  refunds: {
    title: 'Refund policy',
    summary: 'When and how we refund membership payments.',
    sections: [
      { heading: 'Eligible refunds', body: ['Duplicate payments, payments charged without a membership being activated, and requests made within 48 hours where no protected profile has been viewed.'] },
      { heading: 'How to request', body: ['Email billing@nannylink.co.ke with your M-Pesa transaction code. We respond within 3 working days and refund approved amounts to the paying M-Pesa number.'] },
      { heading: 'Suspended accounts', body: ['Accounts suspended for breaching our terms are not eligible for a refund of the remaining period.'] },
    ],
  },
  safety: {
    title: 'Safety guidelines',
    summary: 'Practical steps for families and caregivers to stay safe.',
    sections: [
      { heading: 'For families', body: ['Interview in person in a public place or with another adult present. Check references yourself. Agree terms in writing, including salary, hours, days off and notice period.'] },
      { heading: 'For caregivers', body: ['Never pay a fee to get a job. Share your ID only through NannyLink verification, not by message. Tell someone you trust where you are going for interviews.'] },
      { heading: 'Reporting', body: ['Use “Report this profile” on any profile or message, or email safety@nannylink.co.ke. Reports are reviewed within 24 hours; urgent threats should be reported to the police on 999 or 112.'] },
    ],
  },
}
