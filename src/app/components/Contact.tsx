import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-16">
      <Reveal className="rounded-3xl border border-line bg-surface p-8 md:p-12">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Let&apos;s talk</h2>
        <p className="mt-3 max-w-xl text-lg text-muted">I&apos;m open to mid-level frontend and frontend-leaning full-stack roles. The quickest way to reach me is a message.</p>
        <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition-transform hover:brightness-95 active:scale-95"><Mail size={18} /> Send me a message</a>
        <div className="mt-6 flex gap-5 text-sm font-semibold">
          <a className="inline-flex items-center gap-2 text-link underline underline-offset-4" href={site.linkedin}><Linkedin size={16} /> LinkedIn</a>
          <a className="inline-flex items-center gap-2 text-link underline underline-offset-4" href={site.github}><Github size={16} /> GitHub</a>
        </div>
      </Reveal>
    </section>
  );
}
