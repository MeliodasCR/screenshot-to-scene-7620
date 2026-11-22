import { createFileRoute } from "@tanstack/react-router";
import { Card, NextLink, PageHeader, meta } from "@/components/site/ui";
import { howExpressions } from "@/data/lessons";

export const Route = createFileRoute("/how-expressions")({
  head: () => meta("HOW Expressions — How many, how much, how often", "Ten common HOW expressions with Uzbek meanings, examples and a How many vs How much table."),
  component: How,
});

function How() {
  return (
    <div>
      <PageHeader eyebrow="Part 3 · Special section" title={<>HOW <span className="text-primary">+</span> word</>}>
        HOW can join with another word to ask about number, amount, time, distance, age and size.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {howExpressions.map((h) => (
            <Card key={h.phrase} className="transition hover:-translate-y-1 hover:shadow-lift">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl font-semibold">{h.phrase}</h2>
                <span className="rounded-full bg-cyan-soft px-2.5 py-0.5 text-xs font-semibold text-cyan">{h.uz}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{h.explain}</p>
              <ul className="mt-4 space-y-1.5 border-t pt-4 text-sm">
                {h.ex.map((e) => <li key={e}>• {e}</li>)}
              </ul>
            </Card>
          ))}
        </div>
        <h2 className="mt-16 font-display text-3xl font-semibold">How many vs How much</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border bg-card shadow-card">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-muted text-xs uppercase tracking-widest text-muted-foreground">
              <tr><th className="p-4"></th><th className="p-4 text-primary">How many</th><th className="p-4 text-violet">How much</th></tr>
            </thead>
            <tbody className="divide-y">
              <tr><td className="p-4 font-semibold">Used with</td><td className="p-4">Countable nouns (plural)</td><td className="p-4">Uncountable nouns · prices</td></tr>
              <tr><td className="p-4 font-semibold">Nouns</td><td className="p-4">books, apples, students, cars</td><td className="p-4">water, money, milk, time</td></tr>
              <tr><td className="p-4 font-semibold">Example</td><td className="p-4">How many books do you have?</td><td className="p-4">How much water do you drink?</td></tr>
              <tr><td className="p-4 font-semibold">Answer</td><td className="p-4">Five books.</td><td className="p-4">Two litres. / It costs $10.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <NextLink to="/grammar" label="How to build a WH-question" />
    </div>
  );
}
