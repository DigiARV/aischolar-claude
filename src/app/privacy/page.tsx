import { LegalPage } from "@/components/layout/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "Privacy Policy for Step Up With AI (draft placeholder, to be finalised before launch).", path: "/privacy" });

export default function Page() {
  return <LegalPage title="Privacy Policy"><p>How Step Up With AI collects, uses and protects personal data. Topics to cover: data collected (name, email, usage), purposes, email-provider processors, retention, user rights, cookies and analytics, contact for privacy requests.</p></LegalPage>;
}
