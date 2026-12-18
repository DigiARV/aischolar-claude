import { Container } from "@/components/ui/Section";

export function LegalPage({ doc }: { doc: { title: string; sections: { h: string; p: string }[] } }) {
  return (
    <section className="pb-24 pt-32 sm:pt-40">
      <Container className="max-w-3xl">
        <h1 className="h-display text-5xl">{doc.title}</h1>
        <p className="mt-6 rounded-xl border-2 border-dashed border-ink bg-tint-amber p-4 font-semibold">Draft: this page is a placeholder and has not been reviewed by a lawyer yet.</p>
        <div className="mt-10 grid gap-8">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-2xl font-extrabold">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-muted">{s.p}</p>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
