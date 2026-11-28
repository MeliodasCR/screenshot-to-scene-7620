import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mistake, NextLink, PageHeader, meta } from "@/components/site/ui";
import { lessons } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lessons")({
  head: () => meta("The 8 WH-Words — Lessons", "Lessons on What, Where, When, Why, Who, Whose, Which and How with Uzbek meanings, examples and dialogues."),
  component: Lessons,
});

function Lessons() {
  const [i, setI] = useState(0);
  const l = lessons[i];
  if (!l) return null;
  return (
    <div>
      <PageHeader eyebrow="Part 2 · Lessons" title="Eight question words">Choose a word. Each lesson has a meaning, examples, a dialogue and a common mistake.</PageHeader>
      <section className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap gap-2">
          {lessons.map((x, j) => (
            <Button variant="word" aria-pressed={j === i} data-selected={j === i} key={x.word} onClick={() => setI(j)} className={cn("rounded-full border px-4 py-2 text-sm font-semibold transition", j === i ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent")}>
              {j + 1}. {x.word}
            </Button>
          ))}
        </div>
        <article key={l.word} className="mt-8 animate-rise overflow-hidden rounded-3xl border bg-card shadow-lift">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-between gap-8 bg-primary p-8 text-primary-foreground sm:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-75">Lesson {i + 1} of 8</p>
                <h2 className="mt-4 font-display text-7xl font-bold sm:text-8xl">{l.word.toUpperCase()}</h2>
                <p className="mt-3 text-xl opacity-90">🇺🇿 {l.uz}</p>
              </div>
              <div>
                <p className="text-lg font-semibold">{l.explanation}</p>
                <p className="mt-2 opacity-80">{l.use}</p>
              </div>
            </div>
            <div className="space-y-8 p-8 sm:p-10">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Examples</h3>
                <ul className="mt-3 space-y-2">
                  {l.examples.map((e) => (
                    <li key={e.q} className="rounded-xl bg-muted px-4 py-3">
                      <p className="font-semibold">{e.q}</p>
                      <p className="text-muted-foreground">— {e.a}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Conversation</h3>
                <div className="mt-3 space-y-2">
                  {l.dialogue.map((d, k) => (
                    <div key={k} className={cn("flex", k % 2 ? "justify-end" : "justify-start")}>
                      <div className={cn("max-w-[85%] rounded-2xl px-4 py-2", k % 2 ? "bg-violet-soft" : "bg-cyan-soft")}>
                        <span className="text-xs font-bold text-muted-foreground">{d.speaker}</span>
                        <p>{d.line}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Common mistake</h3>
                <Mistake {...l.mistake} />
              </div>
              {l.note && (
                <aside className="border-l-2 border-violet pl-4">
                  <p className="font-bold text-violet">{l.note.title}</p>
                  <p className="mt-1 text-sm">{l.note.body}</p>
                </aside>
              )}
            </div>
          </div>
        </article>
        <div className="mt-6 flex justify-between">
          <Button variant="course" disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-xl border bg-card px-5 py-2.5 font-semibold disabled:opacity-40">← Previous</Button>
          <Button variant="course" disabled={i === lessons.length - 1} onClick={() => setI(i + 1)} className="rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground disabled:opacity-40">Next word →</Button>
        </div>
      </section>
      <NextLink to="/how-expressions" label="HOW expressions" />
    </div>
  );
}
