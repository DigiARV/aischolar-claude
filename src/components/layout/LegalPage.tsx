import type { LegalDoc } from "@content/legal";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/ui/Section";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <section className="pb-24 pt-32 sm:pt-40">
      <Container className="max-w-3xl">
        <h1 className="h-display text-5xl">{doc.title}</h1>
        <p className="mt-3 text-sm font-semibold text-muted">Last updated {formatDate(doc.updated)}</p>
        <p className="mt-6 text-lg leading-relaxed">{doc.intro}</p>
        <div className="mt-10 grid gap-8">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-2xl font-extrabold">{s.h}</h2>
              {s.p?.map((t) => <p key={t} className="mt-2 leading-relaxed text-muted">{t}</p>)}
              {s.list && (
                <ul className="mt-3 grid gap-2 text-muted">
                  {s.list.map((t) => <li key={t} className="flex gap-3 leading-relaxed"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral" />{t}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
