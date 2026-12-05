"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/site";
import Reveal, { EASE } from "./Reveal";

function Visual({ p }: { p: Project }) {
  if (p.image) {
    return <Image src={p.image} alt={`${p.title} screenshot`} width={1440} height={720} className="aspect-[2/1] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />;
  }
  return (
    <div className="grid aspect-[2/1] w-full place-items-center bg-surface-2" aria-hidden>
      <span className="text-5xl font-bold tracking-tight text-muted/60">{p.title.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
    </div>
  );
}

function Arrow() {
  return <ArrowUpRight size={16} className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none" />;
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function Card({ p, wide }: { p: Project; wide?: boolean }) {
  const reduce = useReducedMotion();
  const linkCls = "group/link inline-flex items-center gap-1 text-link underline underline-offset-4";
  return (
    <motion.article data-reveal variants={cardVariants} whileHover={reduce ? undefined : { y: -4 }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-muted/50 hover:shadow-xl hover:shadow-black/10 ${wide ? "md:col-span-2 md:flex-row" : ""}`}>
      <div className={`overflow-hidden ${wide ? "md:flex md:w-1/2 md:items-center md:bg-surface-2" : ""}`}><Visual p={p} /></div>
      <div className={`flex flex-1 flex-col p-6 ${wide ? "md:w-1/2 md:justify-center md:p-8" : ""}`}>
        <p className="text-sm text-muted">{p.status}</p>
        <h4 className="mt-1 text-xl font-semibold">{p.title}</h4>
        <p className="text-sm text-muted">{p.kind}</p>
        <p className="mt-4 leading-relaxed">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{s}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-5 pt-1 text-sm font-semibold">
          {p.caseStudy && <Link href={`/work/${p.slug}`} className={linkCls}>View details <Arrow /></Link>}
          {p.demo && <a href={p.demo} className={linkCls}>Try the demo <Arrow /></a>}
          {p.live && <a href={p.live} className={linkCls}>Visit site <Arrow /></a>}
          {!p.live && !p.caseStudy && <span className="font-normal text-muted">Not yet launched</span>}
        </div>
      </div>
    </motion.article>
  );
}

const panelVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

type Tab = "all" | Project["type"];
const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "app", label: "Web apps" },
  { id: "website", label: "Websites" },
];

export default function Work() {
  const [tab, setTab] = useState<Tab>("all");
  const reduce = useReducedMotion();
  const items = projects.filter((p) => tab === "all" || p.type === tab);
  const count = (t: Tab) => (t === "all" ? projects.length : projects.filter((p) => p.type === t).length);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setTab(tabs[n].id);
    document.getElementById(`tab-${tabs[n].id}`)?.focus();
  };

  return (
    <section id="work" className="mx-auto max-w-5xl px-5 py-16">
      <Reveal>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Selected work</h2>
      <p className="mt-3 max-w-2xl text-muted">Products and sites I&apos;ve built or owned the frontend for. More on my <a className="text-link underline underline-offset-4" href="https://github.com/Davethadev">GitHub</a>.</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-8 w-fit">
      <div role="tablist" aria-label="Filter work" className="inline-flex rounded-full border border-line bg-surface p-1">
        {tabs.map((t, i) => (
          <button key={t.id} id={`tab-${t.id}`} role="tab" aria-selected={tab === t.id} aria-controls="work-panel" tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)} onKeyDown={(e) => onKey(e, i)}
            className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${tab === t.id ? "text-on-accent" : "text-muted hover:text-ink"}`}>
            {tab === t.id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-accent" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 38 }} />}
            <span className="relative">{t.label} <span className="opacity-70">{count(t.id)}</span></span>
          </button>
        ))}
      </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div key={tab} id="work-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-6 grid gap-6 md:grid-cols-2"
          variants={panelVariants} initial="hidden" whileInView="show" exit="exit" viewport={{ once: true, amount: 0.1 }}>
          {items.map((p, i) => <Card key={p.slug} p={p} wide={items.length % 2 === 1 && i === 0} />)}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
