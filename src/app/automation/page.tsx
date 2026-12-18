import { getProgram } from "@content/programs";
import { pageMetadata } from "@/lib/seo";
import { ProgramPage } from "@/components/program/ProgramPage";

const p = getProgram("automation");
export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/automation" });

export default function Page() {
  return <ProgramPage id="automation" />;
}
