import { Arrow, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <section className="pb-24 pt-36">
      <Container className="max-w-xl text-center">
        <p className="font-display text-8xl font-extrabold">404</p>
        <h1 className="h-display mt-4 text-4xl">This step doesn&apos;t exist</h1>
        <p className="mt-3 text-muted">The page may have moved. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex justify-center gap-3"><Button href="/">Go home <Arrow /></Button><Button href="/master-class" variant="secondary">Master Class</Button></div>
      </Container>
    </section>
  );
}
