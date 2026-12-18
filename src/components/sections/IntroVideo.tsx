import { site } from "@content/site";
import { video } from "@content/home";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

/** Intro video. Renders nothing until `site.introVideoUrl` (YouTube/Vimeo embed URL) is set, so visitors never see a placeholder. */
export function IntroVideo() {
  if (!site.introVideoUrl) return null;
  return (
    <section className="py-10 sm:py-14" aria-label={video.title}>
      <Container>
        <Reveal className="mx-auto max-w-[820px]">
          <div className="box aspect-video overflow-hidden">
            <iframe src={site.introVideoUrl} title={video.title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="size-full" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
