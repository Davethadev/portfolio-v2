import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "../../components/Navbar";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";
import Reveal from "../../components/Reveal";
import { caseStudies } from "@/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.title} | David Umanah`, description: c.tagline };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pb-8 pt-12">
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft size={16} /> Back to work</Link>
        <h1 className="rise mt-6 text-4xl font-bold tracking-tight md:text-5xl">{c.title}</h1>
        <p className="rise rise-2 mt-4 text-xl leading-relaxed text-muted">{c.tagline}</p>

        <dl className="rise rise-3 mt-8 grid grid-cols-2 gap-5 border-y border-line py-6 text-sm md:grid-cols-4">
          <div><dt className="text-muted">Role</dt><dd className="mt-1 font-semibold">{c.role}</dd></div>
          <div><dt className="text-muted">Period</dt><dd className="mt-1 font-semibold">{c.period}</dd></div>
          <div><dt className="text-muted">Status</dt><dd className="mt-1 font-semibold">{c.status}</dd></div>
          {(c.live || c.demo) && (
            <div>
              <dt className="text-muted">Links</dt>
              <dd className="mt-1 flex flex-col gap-1 font-semibold">
                {c.demo && <a href={c.demo} className="inline-flex items-center gap-1 text-link underline underline-offset-4">Try the demo <ArrowUpRight size={14} /></a>}
                {c.live && <a href={c.live} className="inline-flex items-center gap-1 text-link underline underline-offset-4">Visit site <ArrowUpRight size={14} /></a>}
              </dd>
            </div>
          )}
        </dl>

        <Image src={c.image} alt={c.imageAlt} width={1440} height={720} className="mt-10 w-full rounded-2xl border border-line" priority />

        {c.sections.map((s) => (
          <Reveal as="section" key={s.heading} className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight">{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p} className="mt-4 text-lg leading-relaxed text-muted">{p}</p>)}
            {s.gallery && (
              <div className="mt-6 space-y-8">
                {s.gallery.map((g) => (
                  <figure key={g.src}>
                    <Image src={g.src} alt={g.alt} width={1440} height={900} className="w-full rounded-2xl border border-line" />
                    <figcaption className="mt-3 text-sm text-muted">{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            {s.bullets && (
              <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-relaxed text-muted marker:text-accent">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </Reveal>
        ))}

        <Reveal as="section" className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>)}
          </ul>
        </Reveal>
      </main>
      <Contact />
      <Footer />
    </>
  );
}
