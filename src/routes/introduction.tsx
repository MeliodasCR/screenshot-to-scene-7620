import { createFileRoute } from "@tanstack/react-router";
import { Card, NextLink, PageHeader, meta } from "@/components/site/ui";
import { introExamples } from "@/data/lessons";

export const Route = createFileRoute("/introduction")({
  head: () => meta("What Are WH-Questions? — Introduction", "WH-questions ask for specific information. See examples and the difference from Yes/No questions."),
  component: Intro,
});

function Intro() {
  return (
    <div>
      <PageHeader eyebrow="Part 1 · Introduction" title="What are WH-Questions?">
        WH-questions are questions we use to ask for <strong className="text-foreground">specific information</strong>. We can't answer them with just "yes" or "no". Most of them start with the letters <strong className="text-primary">W</strong> and <strong className="text-primary">H</strong>.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {introExamples.map((q, i) => {
            const [w, ...rest] = q.split(" ");
            return (
              <Card key={q} className="animate-rise p-5" >
                <span className="text-xs font-bold text-muted-foreground">0{i + 1}</span>
                <p className="mt-2 text-lg"><span className="font-bold text-primary">{w}</span> {rest.join(" ")}</p>
              </Card>
            );
          })}
        </div>
        <h2 className="mt-16 font-display text-3xl font-semibold">WH-questions vs Yes/No questions</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Yes / No question</p>
            <p className="mt-4 text-2xl font-semibold">Do you like football?</p>
            <p className="mt-2 text-xl text-muted-foreground">— Yes.</p>
            <p className="mt-4 text-sm text-muted-foreground">Starts with a helping verb (do, is, can…). The answer is only yes or no.</p>
          </Card>
          <Card className="border-primary/40 bg-accent">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">WH-question</p>
            <p className="mt-4 text-2xl font-semibold"><span className="text-primary">What</span> sport do you like?</p>
            <p className="mt-2 text-xl text-accent-foreground">— Football.</p>
            <p className="mt-4 text-sm text-accent-foreground/80">Starts with a WH-word. The answer gives new, specific information.</p>
          </Card>
        </div>
      </section>
      <NextLink to="/lessons" label="The 8 WH-words" />
    </div>
  );
}
