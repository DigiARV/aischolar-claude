import { getProgram } from "@content/programs";
import { pageMetadata } from "@/lib/seo";
import { ProgramPage } from "@/components/program/ProgramPage";

const p = getProgram("marketing-business");
export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/marketing-business" });

export default function Page() {
  return <ProgramPage id="marketing-business" />;
}
