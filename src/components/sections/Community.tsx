import { community } from "@content/home";
import { site } from "@content/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icons";
import { Heading, Section } from "@/components/ui/Section";
import { ChatMock } from "@/components/graphics/ChatMock";

export function Community() {
  const url = site.whatsapp.communityChannel;
  return (
    <Section id="community" tone="coral">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Heading eyebrow={community.eyebrow} title={community.title} lead={community.lead} />
          {url ? (
            <Button href={url} variant="dark" size="lg" className="mt-8" track="community_join"><Icon name="whatsapp" className="size-5" />{community.cta}</Button>
          ) : (
            <p className="mt-8 rounded-xl border-2 border-dashed border-ink bg-surface p-4 font-semibold">{community.pending} <a href="/bootcamp" className="tap underline">Register free</a></p>
          )}
        </div>
        <ChatMock />
      </div>
    </Section>
  );
}
