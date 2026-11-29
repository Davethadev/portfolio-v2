import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

const icon = "grid h-11 w-11 place-items-center rounded-full border border-line text-ink hover:bg-surface-2 transition-colors";

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-5 pb-20 pt-20 md:pt-32">
      <h1 className="rise rise-2 max-w-3xl text-[2.125rem] font-bold leading-[1.15] tracking-tight text-balance sm:text-5xl md:text-6xl">
        I build web products people rely on.
      </h1>
      <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        I&apos;m a frontend engineer with 3+ years in React, Next.js and TypeScript. I&apos;m also the founder of Crestward, a school management platform.
      </p>
      <div className="rise rise-4 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex gap-3">
          <a href="#work" className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-3 text-sm font-semibold text-on-accent hover:brightness-95 sm:flex-none sm:px-6 sm:text-base">View work <ArrowRight size={18} /></a>
          <a href={site.cv} download className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line px-4 py-3 text-sm font-semibold hover:bg-surface-2 sm:flex-none sm:px-6 sm:text-base"><Download size={18} /> Download CV</a>
        </div>
        <div className="flex gap-2">
          <a className={icon} href={site.github} aria-label="GitHub"><Github size={18} /></a>
          <a className={icon} href={site.linkedin} aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a className={icon} href={`mailto:${site.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
    </section>
  );
}
