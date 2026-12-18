"use client";
import { m } from "framer-motion";
import { comparison } from "@content/home";
import { Icon } from "@/components/ui/Icons";
import { Heading, Section } from "@/components/ui/Section";

const Mark = ({ yes, delay }: { yes: boolean; delay: number }) => (
  <m.span initial={{ scale: 0, rotate: -30 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay, type: "spring", stiffness: 300, damping: 15 }}
    className={`inline-grid size-8 place-items-center rounded-lg border-2 border-ink ${yes ? "bg-mint" : "bg-tint-coral"}`}>
    <Icon name={yes ? "check" : "x"} className="size-4" /><span className="sr-only">{yes ? "Yes" : "No"}</span>
  </m.span>
);

export function Comparison() {
  return (
    <Section id="compare">
      <Heading eyebrow={comparison.eyebrow} title={comparison.title} />
      <div className="box mt-10 overflow-hidden">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-ink">
              <th scope="col" className="p-3 font-display text-base font-extrabold sm:p-5 sm:text-lg">What you get</th>
              <th scope="col" className="w-[27%] p-2 text-center font-display text-sm font-extrabold leading-tight sm:w-[24%] sm:p-5 sm:text-lg">{comparison.columns[0]}</th>
              <th scope="col" className="w-[27%] bg-tint-amber p-2 text-center font-display text-sm font-extrabold leading-tight sm:w-[24%] sm:p-5 sm:text-lg">{comparison.columns[1].split(/(?<=stepUp)/).map((part, i) => <span key={i}>{i > 0 && <wbr />}{part}</span>)}</th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((r, i) => (
              <m.tr key={r.label} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="border-b-2 border-ink last:border-0">
                <th scope="row" className="p-3 text-sm font-semibold sm:p-5 sm:text-base">{r.label}</th>
                <td className="p-2 text-center sm:p-5"><Mark yes={r.typical} delay={0.15 + i * 0.08} /></td>
                <td className="bg-tint-amber p-2 text-center sm:p-5"><Mark yes={r.us} delay={0.25 + i * 0.08} /></td>
              </m.tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">{comparison.note}</p>
    </Section>
  );
}
