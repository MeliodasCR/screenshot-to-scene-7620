import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const navItems = [
  { to: "/introduction", label: "Introduction" },
  { to: "/lessons", label: "Lessons" },
  { to: "/how-expressions", label: "HOW +" },
  { to: "/grammar", label: "Grammar" },
  { to: "/quiz", label: "Quiz" },
  { to: "/revision", label: "Revision" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-display text-lg text-primary-foreground">?</span>
          <span className="hidden sm:inline">WH<span className="text-primary">·</span>Questions</span>
        </Link>
        <nav className="-mx-2 flex flex-1 gap-1 overflow-x-auto text-sm">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="whitespace-nowrap rounded-full px-3 py-1.5 font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground" activeProps={{ className: "bg-accent !text-accent-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t py-8 text-center text-sm text-muted-foreground">
      WH-Questions · A2 English grammar course
    </footer>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 animate-rise">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      {children && <div className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</div>}
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border bg-card p-6 shadow-card", className)}>{children}</div>;
}

export function Mistake({ wrong, right, note }: { wrong: string; right: string; note?: string }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <div className="rounded-xl bg-destructive-soft px-4 py-3"><span className="text-xs font-bold uppercase text-destructive">✕ Incorrect</span><p className="mt-1 font-medium line-through decoration-destructive/50">{wrong}</p></div>
      <div className="rounded-xl bg-success-soft px-4 py-3"><span className="text-xs font-bold uppercase text-success">✓ Correct</span><p className="mt-1 font-medium">{right}</p></div>
      {note && <p className="text-sm text-muted-foreground sm:col-span-2">{note}</p>}
    </div>
  );
}

export function NextLink({ to, label }: { to: (typeof navItems)[number]["to"] | "/"; label: string }) {
  return (
    <div className="mx-auto mt-16 max-w-6xl px-5">
      <Link to={to} className="group flex items-center justify-between rounded-2xl border bg-card p-6 shadow-card transition hover:shadow-lift">
        <span><span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">Next</span><span className="font-display text-2xl font-semibold">{label}</span></span>
        <span className="text-2xl text-primary transition group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
