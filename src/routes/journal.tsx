import { createFileRoute } from "@tanstack/react-router";
import { GoalForm } from "@/components/planner/goal-form";
import { PrototypeNav } from "@/components/planner/prototype-nav";
import { usePlanner } from "@/hooks/use-planner";
import { STATUS_LABEL, completionPercent, nextStatus, type Status } from "@/lib/planner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Resolve 2027 prototype" },
      { name: "description", content: "A calm, paper-journal take on the 2027 goals planner." },
      { property: "og:title", content: "Journal — Resolve 2027 prototype" },
      {
        property: "og:description",
        content: "A calm, paper-journal take on the 2027 goals planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Journal,
});

const MARK: Record<Status, string> = { idea: "", doing: "~", done: "✓" };

function Journal() {
  const { goals, roasts, add, setStatus, remove, roast } = usePlanner();
  const done = goals.filter((g) => g.status === "done").length;

  return (
    <main className="theme-journal min-h-screen bg-background px-5 py-8 text-foreground">
      <div className="mx-auto max-w-2xl">
        <PrototypeNav label="Prototype 2 · Journal" className="text-muted-foreground" />

        <article className="mt-8 rounded-sm border border-border bg-card px-6 py-10 shadow-xl sm:px-12">
          <header className="border-b-2 border-foreground pb-6">
            <p className="font-hand text-2xl text-primary">Dear future me,</p>
            <h1 className="mt-1 font-serif text-5xl leading-tight font-semibold italic sm:text-6xl">
              Resolutions, 2027
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {done} of {goals.length} crossed off · {completionPercent(goals)}% of the way
            </p>
          </header>

          <ol className="mt-2">
            {goals.map((goal, i) => {
              const r = roasts[goal.id];
              return (
                <li key={goal.id} className="border-b border-border py-4">
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                    <button
                      type="button"
                      aria-label={`Status of ${goal.title}: ${STATUS_LABEL[goal.status]}`}
                      onClick={() => setStatus(goal.id, nextStatus(goal.status))}
                      className={cn(
                        "mt-1 flex size-7 shrink-0 items-center justify-center rounded-sm border-2 border-foreground font-hand text-2xl leading-none",
                        goal.status === "done" && "text-primary",
                        goal.status === "doing" && "text-accent",
                      )}
                    >
                      {MARK[goal.status]}
                    </button>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "font-serif text-xl",
                          goal.status === "done" &&
                            "text-muted-foreground line-through decoration-primary decoration-2",
                        )}
                      >
                        <span className="text-muted-foreground">{i + 1}.</span> {goal.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tracking-wider text-muted-foreground uppercase">
                        <span>{goal.category}</span>
                        <span>{STATUS_LABEL[goal.status]}</span>
                        <button
                          type="button"
                          aria-label={`Roast ${goal.title}`}
                          onClick={() => roast(goal)}
                          className="tracking-wider text-primary uppercase underline underline-offset-4"
                        >
                          Roast this
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${goal.title}`}
                          onClick={() => remove(goal.id)}
                          className="tracking-wider uppercase hover:text-foreground"
                        >
                          Erase
                        </button>
                      </div>
                      {r && (
                        <div data-testid="roast" className="mt-3 -rotate-1 font-hand text-2xl">
                          {r.loading ? (
                            <p className="text-muted-foreground">sharpening my pencil…</p>
                          ) : (
                            <>
                              <p className="text-primary">{r.roast}</p>
                              <p className="mt-1 text-accent">↳ {r.pep}</p>
                              <p className="mt-1 font-sans text-xs text-muted-foreground">
                                Sample roast
                              </p>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <GoalForm
            onAdd={add}
            placeholder="Write another one…"
            buttonLabel="Add goal"
            className="mt-8"
            inputClassName="border-b-2 border-foreground bg-transparent px-1 py-2 font-serif text-xl placeholder:text-muted-foreground placeholder:italic focus:border-primary"
            buttonClassName="rounded-sm bg-foreground px-5 py-2 text-sm font-medium text-background hover:bg-primary"
            chipClassName="rounded-sm border border-border px-3 py-1 text-xs tracking-wider text-muted-foreground uppercase hover:text-foreground"
            chipActiveClassName="border-primary text-primary hover:text-primary"
          />
        </article>
      </div>
    </main>
  );
}
