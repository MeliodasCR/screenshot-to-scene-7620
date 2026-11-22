import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card, PageHeader, meta } from "@/components/site/ui";
import { performanceMessage, quiz, scoreQuiz } from "@/data/quiz";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/quiz")({
  head: () => meta("WH-Questions Quiz — 15 A2 Exercises", "Test yourself with 15 multiple-choice WH-question exercises and see your score instantly."),
  component: Quiz,
});

const letters = ["A", "B", "C", "D"];

function Quiz() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [review, setReview] = useState(false);

  const restart = () => { setIdx(0); setAnswers(quiz.map(() => null)); setSelected(null); setDone(false); setReview(false); };

  if (done) {
    const r = scoreQuiz(answers);
    const wrong = quiz.map((q, i) => ({ q, i, a: answers[i] })).filter((x) => x.a !== x.q.correct);
    return (
      <div>
        <PageHeader eyebrow="Part 5 · Results" title="Your result" />
        <section className="mx-auto max-w-3xl px-5">
          <Card className="animate-rise p-8 text-center sm:p-12">
            <p className="font-display text-7xl font-bold text-primary">{r.correct}<span className="text-3xl text-muted-foreground">/15</span></p>
            <p className="mt-2 text-xl font-semibold">{r.percent}%</p>
            <div className="mx-auto mt-6 flex max-w-sm justify-center gap-3">
              <div className="flex-1 rounded-xl bg-success-soft p-3"><p className="text-2xl font-bold text-success">{r.correct}</p><p className="text-xs font-semibold">Correct</p></div>
              <div className="flex-1 rounded-xl bg-destructive-soft p-3"><p className="text-2xl font-bold text-destructive">{r.incorrect}</p><p className="text-xs font-semibold">Incorrect</p></div>
            </div>
            <p className="mt-6 text-lg font-semibold">{performanceMessage(r.correct)}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {wrong.length > 0 && <button onClick={() => setReview(!review)} className="rounded-xl border bg-card px-5 py-2.5 font-semibold hover:bg-accent">{review ? "Hide review" : "Review incorrect answers"}</button>}
              <button onClick={restart} className="rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground">Restart quiz</button>
              <Link to="/lessons" className="rounded-xl border bg-card px-5 py-2.5 font-semibold hover:bg-accent">Back to lessons</Link>
            </div>
          </Card>
          {review && (
            <div className="mt-6 space-y-3">
              {wrong.map(({ q, i, a }) => (
                <Card key={i} className="animate-rise p-5">
                  <p className="text-xs font-bold text-muted-foreground">Question {i + 1}</p>
                  <p className="mt-1 text-lg font-semibold">{q.prompt.replace("______", q.options[q.correct]!)}</p>
                  <p className="mt-2 text-sm"><span className="text-destructive line-through">{a !== null && a !== undefined ? q.options[a] : "—"}</span> → <span className="font-semibold text-success">{q.options[q.correct]}</span></p>
                  <p className="mt-1 text-sm text-muted-foreground">{q.explanation}</p>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  const q = quiz[idx]!;
  const submitted = answers[idx] !== null;
  const progress = ((idx + (submitted ? 1 : 0)) / quiz.length) * 100;

  const submit = () => { if (selected === null) return; const next = [...answers]; next[idx] = selected; setAnswers(next); };
  const next = () => { if (idx === quiz.length - 1) setDone(true); else { setIdx(idx + 1); setSelected(null); } };

  return (
    <div>
      <PageHeader eyebrow="Part 5 · Quiz" title="Test yourself">Choose the correct word. You can't change an answer after you check it.</PageHeader>
      <section className="mx-auto max-w-3xl px-5">
        <div className="mb-3 flex justify-between text-sm font-semibold"><span>Question {idx + 1} of {quiz.length}</span><span className="text-muted-foreground">{Math.round(progress)}%</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} /></div>
        <Card key={idx} className="mt-6 animate-rise p-6 sm:p-10">
          <p className="font-display text-3xl font-semibold sm:text-4xl">{q.prompt}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {q.options.map((o, k) => {
              const isCorrect = submitted && k === q.correct;
              const isWrong = submitted && k === answers[idx] && k !== q.correct;
              return (
                <button key={o} disabled={submitted} onClick={() => setSelected(k)}
                  className={cn("flex items-center gap-3 rounded-xl border-2 p-4 text-left font-semibold transition",
                    !submitted && (selected === k ? "border-primary bg-accent" : "hover:border-primary/40 hover:bg-muted"),
                    isCorrect && "border-success bg-success-soft",
                    isWrong && "border-destructive bg-destructive-soft",
                    submitted && !isCorrect && !isWrong && "opacity-50")}>
                  <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm", isCorrect ? "bg-success text-primary-foreground" : isWrong ? "bg-destructive text-destructive-foreground" : selected === k ? "bg-primary text-primary-foreground" : "bg-muted")}>{letters[k]}</span>
                  {o}
                </button>
              );
            })}
          </div>
          {submitted && (
            <div className={cn("mt-6 animate-rise rounded-xl p-4", answers[idx] === q.correct ? "bg-success-soft" : "bg-destructive-soft")}>
              <p className={cn("font-bold", answers[idx] === q.correct ? "text-success" : "text-destructive")}>
                {answers[idx] === q.correct ? "✓ Correct!" : `✕ Not quite. The correct answer is ${letters[q.correct]}) ${q.options[q.correct]}.`}
              </p>
              <p className="mt-1 text-sm">{q.explanation}</p>
            </div>
          )}
          <div className="mt-8 flex justify-end">
            {!submitted
              ? <button disabled={selected === null} onClick={submit} className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-40">Check answer</button>
              : <button onClick={next} className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground">{idx === quiz.length - 1 ? "See results" : "Next →"}</button>}
          </div>
        </Card>
      </section>
    </div>
  );
}
