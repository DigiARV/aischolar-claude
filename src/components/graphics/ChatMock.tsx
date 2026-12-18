"use client";
import { m } from "framer-motion";
import { community } from "@content/home";
import { LogoMark } from "@/components/layout/Logo";

/** WhatsApp-style chat mock; bubbles appear one by one. Illustrative. */
export function ChatMock() {
  return (
    <div className="box mx-auto w-full max-w-sm overflow-hidden bg-[#efe7dc]" role="img" aria-label="Illustration of the stepUpwithAI WhatsApp channel with sample tips">
      <div className="flex items-center gap-3 border-b-2 border-ink bg-[#17594a] px-4 py-3 text-white">
        <LogoMark className="size-9" />
        <div><p className="font-bold leading-tight">stepUpwithAI</p><p className="text-xs">Channel · sample messages</p></div>
      </div>
      <div className="grid gap-3 p-4">
        {community.chat.map((c, i) => (
          <m.p key={i} initial={{ opacity: 0, y: 14, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.25 + i * 0.45, duration: 0.4 }}
            className={`max-w-[85%] rounded-2xl border-2 border-ink px-3.5 py-2.5 text-sm shadow-brut-sm ${c.from === "me" ? "ml-auto rounded-br-md bg-[#d9fdd3]" : "rounded-bl-md bg-surface"}`}>
            {c.text}
          </m.p>
        ))}
        <m.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.7 }} className="flex w-16 gap-1 rounded-2xl border-2 border-ink bg-surface px-3 py-3" aria-hidden>
          {[0, 1, 2].map((d) => <span key={d} className="size-2 rounded-full bg-ink/60 motion-safe:animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />)}
        </m.div>
      </div>
    </div>
  );
}
