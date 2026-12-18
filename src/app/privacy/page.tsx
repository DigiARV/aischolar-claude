import { legal } from "@content/legal";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/LegalPage";

const doc = legal.privacy;
export const metadata = pageMetadata({ title: doc.title, description: "How stepUpwithAI collects, uses and protects the details you share when you register for a bootcamp, join a waitlist or contact us.", path: "/privacy" });

export default function Page() {
  return <LegalPage doc={doc} />;
}
