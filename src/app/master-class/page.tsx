import { getProgram } from "@content/programs";
import { pageMetadata } from "@/lib/seo";
import { ProgramPage } from "@/components/program/ProgramPage";

const p = getProgram("master-class");
export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/master-class" });

export default function Page() {
  return <ProgramPage id="master-class" />;
}
