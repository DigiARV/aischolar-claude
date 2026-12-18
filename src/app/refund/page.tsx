import { legal } from "@content/legal";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/LegalPage";

const doc = legal.refund;
export const metadata = pageMetadata({ title: doc.title, description: `${doc.title} for stepUpwithAI.`, path: "/refund" });

export default function Page() {
  return <LegalPage doc={doc} />;
}
