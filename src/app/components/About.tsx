import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-16">
      <div className="grid gap-10 md:grid-cols-[1fr_220px] md:items-start">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">About</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-ink">
            <p>I&apos;m a frontend engineer based in Lagos. I studied Computer Science at the University of Nigeria, Nsukka, and have been building web apps since 2022: contract and freelance work first, then Bloocode Technology, where I joined as an intern and was promoted to Associate.</p>
            <p>I care about giving people <strong>a great experience</strong> from start to finish, and that includes how a product looks and feels. I pay close attention to the smallest details: the colours, the spacing, the way pages transition and menus open.</p>
            <p>I&apos;m also the founder of Crestward, a school management platform I designed and am preparing for its first school, and Jarful, a household food inventory app. I&apos;m looking for a <strong>mid-level frontend role</strong> (or frontend-leaning full-stack) on a product team, remote or in Lagos. SaaS and fintech especially.</p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="mx-auto">
        <div className="grid h-44 w-44 place-items-center overflow-hidden rounded-full bg-accent md:h-52 md:w-52">
          <Image src="/nicer-avatar.png" alt="Illustrated portrait of David Umanah" width={398} height={398} />
        </div>
        </Reveal>
      </div>
    </section>
  );
}
