import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, meta } from "@/components/site/ui";
import { lessons } from "@/data/lessons";

export const Route = createFileRoute("/revision")({
  head: () => meta("WH-Questions Revision Table", "A summary of all 8 WH-words with Uzbek meanings and what they are used for."),
  component: Revision,
});

const usedFor = ["Things, information, actions", "Places", "Time and dates", "Reasons", "People", "Ownership", "A choice between options", "Ways, methods, conditions"];

function Revision() {
  return (
    <div>
      <PageHeader eyebrow="Part 6 · Final revision" title="Everything on one page" />
      <section className="mx-auto max-w-6xl px-5">
        <div className="overflow-x-auto rounded-2xl border bg-card shadow-card">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-muted text-xs uppercase tracking-widest text-muted-foreground">
              <tr><th className="p-4">WH-word</th><th className="p-4">Uzbek</th><th className="p-4">Used for</th><th className="p-4">Example</th></tr>
            </thead>
            <tbody className="divide-y">
              {lessons.map((l, i) => (
                <tr key={l.word} className="transition hover:bg-accent/50">
                  <td className="p-4 font-display text-xl font-semibold text-primary">{l.word}</td>
                  <td className="p-4">{l.uz}</td>
                  <td className="p-4">{usedFor[i]}</td>
                  <td className="p-4 text-muted-foreground">{l.examples[0]?.q}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-12 rounded-3xl bg-primary p-10 text-center text-primary-foreground shadow-lift sm:p-14">
          <p className="mx-auto max-w-2xl font-display text-2xl font-semibold sm:text-3xl">Now you know how to ask better questions in English. Keep practising and use WH-Questions in your everyday conversations!</p>
          <Link to="/" className="mt-8 inline-block rounded-xl bg-card px-6 py-3 font-semibold text-primary">← Back to Home</Link>
        </div>
      </section>
    </div>
  );
}
