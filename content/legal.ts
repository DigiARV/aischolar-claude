/**
 * Legal pages. Plain-English drafts written for India (DPDP Act 2023-aware).
 * TODO (before taking payments): have a lawyer review all three, and add your legal entity name,
 * registered address and grievance officer name (see content/TODO.md). Update `updated` when you change them.
 */
export interface LegalSection { h: string; p?: string[]; list?: string[] }
export interface LegalDoc { title: string; updated: string; intro: string; sections: LegalSection[] }

const email = "enquiry@stepupwithai.com";

export const legal: Record<"privacy" | "terms" | "refund", LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    updated: "2026-12-18",
    intro: "This policy explains what personal data stepUpwithAI (\"we\", \"us\") collects through stepupwithai.com, why, and the choices you have. We keep it short and plain on purpose.",
    sections: [
      { h: "What we collect", list: [
        "What you type into our forms: your name, email, WhatsApp number, your role, the program you're interested in, and any message you send.",
        "Your consent choices, and the page you signed up from.",
        "If analytics are switched on: anonymous usage data (pages visited, device and browser type, approximate location) through Google Analytics and Meta Pixel, using cookies.",
        "When payments open: payment details are handled by our payment provider. We never see or store your full card or bank details.",
      ] },
      { h: "Why we use it", list: [
        "To send you what you asked for: bootcamp dates and joining links, the free guide, waitlist updates, or a reply to your message.",
        "To run the programs you join: class links, recordings, community access and certificates.",
        "To send occasional AI tips and program updates, only if you agreed to them. Every email has an unsubscribe link.",
        "To understand how the website is used and improve it.",
        "To meet legal, tax and accounting obligations.",
      ] },
      { h: "Your consent", p: ["We use your details on the basis of the consent you give when you tick the box on a form. You can withdraw it at any time by unsubscribing or emailing us, and we'll stop. Withdrawing doesn't affect what we did before."] },
      { h: "Who we share it with", p: ["We don't sell your data. We share it only with the services that help us run stepUpwithAI, and only what they need:"], list: [
        "Website hosting (Vercel).",
        "Email and contact management (for example Google Workspace or Brevo).",
        "WhatsApp (Meta), if you give us your number for session reminders or community access.",
        "Analytics (Google, Meta), if switched on.",
        "Our payment provider, once payments open.",
      ] },
      { h: "Where it's stored and for how long", p: ["Some of these services store data outside India. We keep your details only as long as we need them for the reason you gave them, or as long as the law requires, and then delete them."] },
      { h: "Your rights", p: [`You can ask us to show you the data we hold about you, correct it, delete it, or stop using it. You can also nominate someone to exercise these rights for you. Email ${email} and we'll respond within the time the law requires. If you're not satisfied, you can complain to the Data Protection Board of India.`] },
      { h: "Children", p: ["Our programs are for adults. If you're under 18, please ask a parent or guardian to register for you."] },
      { h: "Keeping it safe", p: ["We use reputable providers and limit who can access your data. No system is perfectly secure, so please don't send us passwords or sensitive personal information."] },
      { h: "Changes and contact", p: [`If we change this policy we'll update the date at the top, and tell you by email if the change is significant. Questions or requests: ${email}.`] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "2026-12-18",
    intro: "These terms apply when you use stepupwithai.com or join a stepUpwithAI program. By using the site or enrolling, you agree to them.",
    sections: [
      { h: "Using this website", list: [
        "Use the site lawfully. Don't try to break it, overload it, or copy it in bulk.",
        "Information on the site is for general education. It isn't legal, financial or professional advice.",
      ] },
      { h: "Enrolling", list: [
        "Your place in a paid program is confirmed once your payment is received and we email you a confirmation.",
        "Please give accurate details. Access is personal to you and can't be transferred without our agreement.",
        "Prices are in Indian rupees. Any taxes that apply are shown before you pay.",
      ] },
      { h: "What you get", list: [
        "Each program page says what's included: live sessions, labs, recordings, community access and any certificate.",
        "Live sessions happen on the schedule we share before the start date. If we need to move a session, we'll tell you in advance and the recording will be available.",
        "AI changes fast, so we update topics and tools during a program to keep it current. The overall scope stays as described.",
      ] },
      { h: "Using the material", list: [
        "Course videos, templates and materials are for your own learning and work. Please don't share class links or recordings, or resell or republish the material.",
        "Prompts and templates you adapt for your own work are yours to use.",
      ] },
      { h: "Community rules", list: [
        "Be respectful. No spam, selling, or sharing other members' details.",
        "We may remove anyone who breaks these rules, without a refund if the breach is serious.",
      ] },
      { h: "Certificates", p: ["Where a program includes a certificate, it is a certificate of completion from stepUpwithAI, issued when you meet the completion criteria we share in the program. It is not a government-recognised or accredited qualification."] },
      { h: "Third-party AI tools", p: ["We teach tools made by other companies, such as ChatGPT, Claude and Gemini. You'll need your own accounts; free versions are usually enough to start. Their terms and prices apply, and they can change. We aren't affiliated with or endorsed by these companies."] },
      { h: "No guaranteed results", p: ["We teach practical skills, but results depend on how you apply them. We don't promise any particular income, job, or business outcome."] },
      { h: "Liability", p: ["We provide the programs with reasonable care and skill. To the extent the law allows, our total liability to you for any claim is limited to the amount you paid for the program concerned. Nothing in these terms limits rights you have under Indian consumer law."] },
      { h: "Refunds", p: ["See our Refund Policy."] },
      { h: "Law and disputes", p: ["These terms are governed by the laws of India. We'd always rather sort things out directly, so please email us first."] },
      { h: "Changes and contact", p: [`We may update these terms and will change the date at the top when we do. Changes don't affect programs you've already paid for. Questions: ${email}.`] },
    ],
  },
  refund: {
    title: "Refund Policy",
    updated: "2026-12-18",
    intro: "We want you to join only if the program is right for you. Here's exactly how refunds work.",
    sections: [
      { h: "AI Master Class: 7-day refund", list: [
        "You can ask for a full refund within 7 days of the day you get access (the day we email your joining details).",
        "You don't have to give a reason, though feedback helps us improve.",
        "After 7 days, payments aren't refundable, except as described under \"If we cancel or change a program\".",
      ] },
      { h: "Mini programs", p: ["Mini programs aren't on sale yet. Their refund terms will be published here before enrolment opens, and you'll see them before you pay."] },
      { h: "Free bootcamp", p: ["The bootcamp is free, so there's nothing to refund."] },
      { h: "If we cancel or change a program", p: ["If we cancel a program, or change it so much that it's no longer what you paid for, you can choose a full refund, or a partial refund for the part you haven't received."] },
      { h: "How to ask for a refund", p: [`Email ${email} from the address you enrolled with, with your name and payment reference. We'll confirm within 2 working days and process approved refunds to your original payment method within 7 working days. Your bank may take a few more days to show it.`] },
    ],
  },
};
