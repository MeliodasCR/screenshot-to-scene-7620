import { createFileRoute, Link } from "@tanstack/react-router";
import { meta } from "@/components/site/ui";

export const Route = createFileRoute("/")({
  head: () => meta("Master WH-Questions — A2 English Grammar", "Learn how to ask questions in English with confidence: 8 WH-words, clear lessons and 15 interactive exercises."),
  component: Home,
});

const bubbles = [
  { w: "What", c: "bg-primary text-primary-foreground", pos: "left-[6%] top-[8%]", r: "-6deg", d: "0s" },
  { w: "Where", c: "bg-violet-soft text-violet", pos: "right-[4%] top-[4%]", r: "5deg", d: "1s" },
  { w: "When", c: "bg-cyan-soft text-cyan", pos: "left-[0%] top-[44%]", r: "4deg", d: "2s" },
  { w: "Why", c: "bg-card text-foreground border", pos: "right-[10%] top-[38%]", r: "-4deg", d: "0.5s" },
  { w: "Who", c: "bg-violet text-primary-foreground", pos: "left-[14%] bottom-[6%]", r: "3deg", d: "1.5s" },
  { w: "Whose", c: "bg-accent text-accent-foreground", pos: "right-[2%] bottom-[16%]", r: "-3deg", d: "2.5s" },
  { w: "Which", c: "bg-cyan text-primary-foreground", pos: "left-[40%] top-[0%]", r: "2deg", d: "3s" },
  { w: "How", c: "bg-card text-primary border", pos: "left-[46%] bottom-[0%]", r: "-5deg", d: "1.2s" },
];

const stats = [
  { n: "8", l: "Main WH-question words" },
  { n: "15", l: "Interactive exercises" },
  { n: "A2", l: "English level" },
  { n: "★", l: "Beginner-friendly explanations" },
];

function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">English grammar · Level A2</span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
              Master<br /><span className="text-primary">WH-</span>Questions
            </h1>
            <p className="mt-6 text-xl font-semibold">Learn how to ask questions in English with confidence.</p>
            <p className="mt-3 max-w-xl text-muted-foreground">Discover the most important WH-questions, understand how they work, explore practical examples, and test your knowledge with 15 interactive exercises.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/introduction" className="rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lift transition hover:-translate-y-0.5">Start Learning →</Link>
              <Link to="/quiz" className="rounded-xl border bg-card px-6 py-3.5 font-semibold transition hover:bg-accent">Take the Quiz</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden>
            <div className="absolute inset-[18%] grid place-items-center rounded-full border-2 border-dashed border-primary/30">
              <span className="font-display text-[9rem] font-bold leading-none text-primary">?</span>
            </div>
            {bubbles.map((b) => (
              <span key={b.w} className={`absolute ${b.pos} animate-floaty rounded-2xl px-4 py-2 text-lg font-bold shadow-card ${b.c}`} style={{ ["--r" as string]: b.r, animationDelay: b.d }}>{b.w}?</span>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl border bg-card p-5 shadow-card">
              <div className="font-display text-4xl font-semibold text-primary">{s.n}</div>
              <div className="mt-1 text-sm font-medium text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
