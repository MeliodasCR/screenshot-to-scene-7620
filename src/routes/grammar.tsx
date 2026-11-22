import { createFileRoute } from "@tanstack/react-router";
import { Card, Mistake, NextLink, PageHeader, meta } from "@/components/site/ui";

export const Route = createFileRoute("/grammar")({
  head: () => meta("WH-Question Grammar Structures", "Learn four simple patterns to form WH-questions with do/does, be, did and modal verbs."),
  component: Grammar,
});

const structures = [
  { name: "Present Simple", parts: ["WH-word", "do / does", "subject", "base verb", "?"], ex: ["Where do you live?", "What does she like?"] },
  { name: "Verb BE", parts: ["WH-word", "am / is / are", "subject", "?"], ex: ["Where are you?", "Why is he happy?"] },
  { name: "Past Simple", parts: ["WH-word", "did", "subject", "base verb", "?"], ex: ["Where did you go?", "What did she buy?"] },
  { name: "Modal verbs", parts: ["WH-word", "can / should / will", "subject", "base verb", "?"], ex: ["What can you do?", "Where should we go?"] },
];
const chip = ["bg-primary text-primary-foreground", "bg-violet-soft text-violet", "bg-cyan-soft text-cyan", "bg-accent text-accent-foreground", "bg-muted text-muted-foreground"];

const helpers = [
  { w: "do", when: "I, you, we, they · present", ex: "What do they eat?" },
  { w: "does", when: "he, she, it · present", ex: "Where does he work?" },
  { w: "did", when: "all subjects · past", ex: "When did you arrive?" },
  { w: "am", when: "I · verb be", ex: "Where am I?" },
  { w: "is", when: "he, she, it · verb be", ex: "Who is she?" },
  { w: "are", when: "you, we, they · verb be", ex: "How are you?" },
];

function Grammar() {
  return (
    <div>
      <PageHeader eyebrow="Part 4 · Grammar" title="Building a WH-question">Most WH-questions follow one of four patterns. The helping verb always comes <strong className="text-foreground">before</strong> the subject.</PageHeader>
      <section className="mx-auto max-w-6xl space-y-4 px-5">
        {structures.map((s, i) => (
          <Card key={s.name} className="grid gap-6 md:grid-cols-[180px_1fr_1fr] md:items-center">
            <div><span className="text-xs font-bold text-muted-foreground">Structure {i + 1}</span><p className="font-display text-xl font-semibold">{s.name}</p></div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm">
              {s.parts.map((p, k) => (<span key={k} className="flex items-center gap-1.5">{k > 0 && p !== "?" && <span className="text-muted-foreground">+</span>}<span className={`rounded-lg px-2.5 py-1 ${chip[k]}`}>{p}</span></span>))}
            </div>
            <ul className="space-y-1 font-medium">{s.ex.map((e) => <li key={e}>{e}</li>)}</ul>
          </Card>
        ))}
        <h2 className="pt-12 font-display text-3xl font-semibold">Which helping verb?</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {helpers.map((h) => (
            <Card key={h.w} className="p-5">
              <p className="font-mono text-2xl font-bold text-primary">{h.w}</p>
              <p className="text-sm text-muted-foreground">{h.when}</p>
              <p className="mt-3 font-medium">{h.ex}</p>
            </Card>
          ))}
        </div>
        <Card className="mt-12 border-destructive/30">
          <h2 className="font-display text-2xl font-semibold">⚠ Common mistakes</h2>
          <div className="mt-5 space-y-5">
            <Mistake wrong="Where you live?" right="Where do you live?" note="You need the helping verb do." />
            <Mistake wrong="What does she likes?" right="What does she like?" note="After does, use the base verb (no -s)." />
          </div>
        </Card>
      </section>
      <NextLink to="/quiz" label="Take the quiz" />
    </div>
  );
}
