"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import ScrollProgress from "./ScrollProgress";
import { site } from "@/data/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];
const sectionIds = links.map((l) => l.href.split("#")[1]);

function MenuIcon({ open }: { open: boolean }) {
  const t = { duration: 0.25, ease: "easeInOut" as const };
  return (
    <span className="relative block h-4 w-5" aria-hidden>
      <motion.span className="absolute left-0 h-0.5 w-5 rounded bg-current" initial={false} animate={{ top: open ? 7 : 1, rotate: open ? 45 : 0 }} transition={t} />
      <motion.span className="absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current" initial={false} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.2 : 1 }} transition={t} />
      <motion.span className="absolute left-0 h-0.5 w-5 rounded bg-current" initial={false} animate={{ top: open ? 7 : 13, rotate: open ? -45 : 0 }} transition={t} />
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Highlight the nav link for the section that is crossing the middle of the screen (home page only).
  useEffect(() => {
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) {
      setActive(null);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const list = { show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: reduce ? 0 : 0.08 } }, hidden: {} };
  const item = { hidden: reduce ? { opacity: 0 } : { opacity: 0, x: -16 }, show: { opacity: 1, x: 0, transition: { duration: 0.3 } } };

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <Link href="/" className="text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>David Umanah</Link>
          <ul className="hidden items-center gap-7 md:flex">
            {links.map((l) => {
              const on = active === l.href.split("#")[1];
              return (
                <li key={l.href} className="relative">
                  <a href={l.href} aria-current={on ? "location" : undefined} className={`text-sm transition-colors ${on ? "text-ink" : "text-muted hover:text-ink"}`}>{l.label}</a>
                  {on && <motion.span layoutId="nav-underline" aria-hidden className="absolute -bottom-2 left-0 right-0 h-0.5 rounded bg-accent" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 38 }} />}
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-2">
            <a href={site.cv} download className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-transform hover:brightness-95 active:scale-95 sm:block">Download CV</a>
            <ThemeToggle />
            <button className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
              <MenuIcon open={open} />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <>
              <motion.div key="backdrop" className="absolute left-0 top-full h-screen w-full bg-black/50 backdrop-blur-sm md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setOpen(false)} aria-hidden />
              <motion.div key="panel" id="mobile-menu" className="absolute left-0 top-full w-full border-b border-line bg-bg px-5 pb-7 pt-2 shadow-2xl md:hidden"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }} transition={{ duration: 0.25, ease: "easeOut" }}>
                <motion.ul variants={list} initial="hidden" animate="show">
                  {links.map((l) => (
                    <motion.li key={l.href} variants={item} className="border-b border-line">
                      <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-2xl font-semibold">{l.label}<span className="text-muted" aria-hidden>→</span></a>
                    </motion.li>
                  ))}
                  <motion.li variants={item} className="pt-6">
                    <a href={site.cv} download onClick={() => setOpen(false)} className="block rounded-full bg-accent px-5 py-3 text-center font-semibold text-on-accent">Download CV</a>
                  </motion.li>
                </motion.ul>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
