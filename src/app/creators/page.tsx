import { getProgram } from "@content/programs";
import { pageMetadata } from "@/lib/seo";
import { ProgramPage } from "@/components/program/ProgramPage";

const p = getProgram("creators");
export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/creators" });

export default function Page() {
  return <ProgramPage id="creators" />;
}
