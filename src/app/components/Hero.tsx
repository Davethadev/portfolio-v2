import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

const icon = "grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-surface-2 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const press = "group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-none sm:px-6 sm:text-base";

const title = "I build web products people rely on.";

export default function Hero() {
  const words = title.split(" ");
  return (
    <div className="relative isolate">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="glow glow-a" />
        <span className="glow glow-b" />
      </div>
      <section className="mx-auto max-w-5xl px-5 pb-20 pt-20 md:pt-32">
        <h1 aria-label={title} className="max-w-3xl text-[2.125rem] font-bold leading-[1.15] tracking-tight text-balance sm:text-5xl md:text-6xl">
          {words.map((w, i) => (
            <span key={i} aria-hidden>
              <span className="word"><span style={{ ["--i" as string]: i }}>{w}</span></span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          I&apos;m a frontend engineer with 3+ years in React, Next.js and TypeScript. I&apos;m also the founder of Crestward, a school management platform.
        </p>
        <div className="rise rise-4 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex gap-3">
            <a href="#work" className={`${press} bg-accent text-on-accent hover:brightness-95`}>View work <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" /></a>
            <a href={site.cv} download className={`${press} border border-line hover:bg-surface-2`}><Download size={18} className="transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none" /> Download CV</a>
          </div>
          <div className="flex gap-2">
            <a className={icon} href={site.github} aria-label="GitHub"><Github size={18} /></a>
            <a className={icon} href={site.linkedin} aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a className={icon} href={`mailto:${site.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
