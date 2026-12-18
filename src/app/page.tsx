import { site } from "@content/site";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { ToolShelf } from "@/components/graphics/ToolShelf";
import { IntroVideo } from "@/components/sections/IntroVideo";
import { Quiz } from "@/components/sections/Quiz";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Audiences } from "@/components/sections/Audiences";
import { Modules } from "@/components/sections/Modules";
import { Builds } from "@/components/sections/Builds";
import { Testimonials } from "@/components/sections/Testimonials";
import { StayCurrent } from "@/components/sections/StayCurrent";
import { LiveSessions } from "@/components/sections/LiveSessions";
import { Pricing } from "@/components/sections/Pricing";
import { MiniPrograms } from "@/components/sections/MiniPrograms";
import { BootcampBanner } from "@/components/sections/BootcampBanner";
import { Comparison } from "@/components/sections/Comparison";
import { Community } from "@/components/sections/Community";
import { FoundersTeaser } from "@/components/sections/FoundersTeaser";
import { FaqSection } from "@/components/sections/FaqSection";
import { FreeGuide } from "@/components/sections/FreeGuide";
import { ClosingBanner } from "@/components/sections/ClosingBanner";

export const metadata = pageMetadata({ title: `${site.name}: AI you can actually use`, description: site.description, path: "/" });

export default function Home() {
  return (
    <>
      <Hero />
      <ToolShelf />
      <IntroVideo />
      <Quiz />
      <HowItWorks />
      <Audiences />
      <Modules />
      <Builds />
      <StayCurrent />
      <LiveSessions />
      <Pricing />
      <MiniPrograms />
      <BootcampBanner />
      <Comparison />
      <Testimonials />
      <Community />
      <FoundersTeaser />
      <FreeGuide />
      <FaqSection />
      <ClosingBanner />
    </>
  );
}
