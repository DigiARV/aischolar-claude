import { legal } from "@content/legal";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/LegalPage";

const doc = legal.refund;
export const metadata = pageMetadata({ title: doc.title, description: "How refunds work for stepUpwithAI programs, including the 7-day refund on the AI Master Class and how to request one.", path: "/refund" });

export default function Page() {
  return <LegalPage doc={doc} />;
}
