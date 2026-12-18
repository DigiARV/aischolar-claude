import { site } from "@content/site";
import { video } from "@content/home";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

/** Intro video. Shows a placeholder until `site.introVideoUrl` (YouTube/Vimeo embed URL) is set. */
export function IntroVideo() {
  return (
    <section className="py-10 sm:py-14" aria-label={video.title}>
      <Container>
        <Reveal className="mx-auto max-w-[820px]">
          {site.introVideoUrl ? (
            <div className="box aspect-video overflow-hidden">
              <iframe src={site.introVideoUrl} title={video.title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="size-full" />
            </div>
          ) : (
            <div className="box relative grid aspect-video place-items-center overflow-hidden bg-tint-amber" role="img" aria-label="Intro video placeholder">
              <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(var(--ink)_1px,transparent_1px)] [background-size:18px_18px]" />
              <span className="relative grid size-20 place-items-center rounded-full border-2 border-ink bg-amber shadow-brut sm:size-24">
                <span className="pulse-dot absolute inset-0 rounded-full bg-amber/60" aria-hidden />
                <svg viewBox="0 0 24 24" className="relative size-9" aria-hidden><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>
              </span>
              <span className="absolute bottom-4 left-4 rounded-full border-2 border-ink bg-surface px-3 py-1 text-sm font-bold">{video.placeholder}</span>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
