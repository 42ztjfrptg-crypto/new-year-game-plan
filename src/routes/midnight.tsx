import { createFileRoute } from "@tanstack/react-router";
import { GoalForm } from "@/components/planner/goal-form";
import { PrototypeNav } from "@/components/planner/prototype-nav";
import { useDaysToNewYear, usePlanner } from "@/hooks/use-planner";
import { CATEGORIES, STATUS_LABEL, completionPercent, nextStatus } from "@/lib/planner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/midnight")({
  head: () => ({
    meta: [
      { title: "Midnight — Resolve 2027 prototype" },
      { name: "description", content: "A dark, celebratory take on the 2027 goals planner." },
      { property: "og:title", content: "Midnight — Resolve 2027 prototype" },
      {
        property: "og:description",
        content: "A dark, celebratory take on the 2027 goals planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Midnight,
});

function Midnight() {
  const { goals, roasts, add, setStatus, remove, roast } = usePlanner();
  const days = useDaysToNewYear();
  const percent = completionPercent(goals);
  const doing = goals.filter((g) => g.status === "doing").length;

  return (
    <main className="theme-midnight min-h-screen bg-background bg-night px-5 py-8 text-foreground">
      <div className="mx-auto max-w-5xl">
        <PrototypeNav label="Prototype 1 · Midnight" className="text-muted-foreground" />

        <header className="mt-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-sm tracking-[0.3em] text-primary uppercase">Your year ahead</p>
            <h1 className="mt-2 font-serif text-7xl leading-none font-extrabold sm:text-9xl">
              2027
            </h1>
            <p className="mt-4 max-w-md text-muted-foreground">
              Write it down, get teased about it, then go do it anyway.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "days to go", value: days ?? "–" },
              { label: "in progress", value: doing },
              { label: "done", value: `${percent}%` },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card px-4 py-3">
                <dd className="font-serif text-3xl font-semibold text-primary">{s.value}</dd>
                <dt className="mt-1 text-xs text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </header>

        <div
          className="mt-8 h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Goals done"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-primary to-accent transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>

        <GoalForm
          onAdd={add}
          className="mt-8 rounded-2xl border border-border bg-card p-4"
          inputClassName="rounded-xl border border-input bg-background px-4 py-3 placeholder:text-muted-foreground focus:border-primary"
          buttonClassName="rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90"
          chipClassName="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground hover:text-foreground"
          chipActiveClassName="border-primary bg-primary/15 text-primary hover:text-primary"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CATEGORIES.map((category) => {
            const list = goals.filter((g) => g.category === category);
            if (list.length === 0) return null;
            return (
              <section
                key={category}
                aria-label={category}
                className="rounded-3xl border border-border bg-card/70 p-5 backdrop-blur-sm"
              >
                <h2 className="flex items-baseline justify-between font-serif text-2xl font-semibold">
                  {category}
                  <span className="font-sans text-xs text-muted-foreground">
                    {list.filter((g) => g.status === "done").length}/{list.length} done
                  </span>
                </h2>
                <ul className="mt-4 space-y-3">
                  {list.map((goal) => {
                    const r = roasts[goal.id];
                    return (
                      <li key={goal.id} className="rounded-2xl bg-background/60 p-4">
                        <p
                          className={cn(
                            "font-medium",
                            goal.status === "done" && "text-muted-foreground line-through",
                          )}
                        >
                          {goal.title}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                          <button
                            type="button"
                            aria-label={`Status of ${goal.title}: ${STATUS_LABEL[goal.status]}`}
                            onClick={() => setStatus(goal.id, nextStatus(goal.status))}
                            className={cn(
                              "rounded-full border px-3 py-1",
                              goal.status === "idea" && "border-border text-muted-foreground",
                              goal.status === "doing" && "border-accent text-accent",
                              goal.status === "done" &&
                                "border-primary bg-primary text-primary-foreground",
                            )}
                          >
                            {STATUS_LABEL[goal.status]}
                          </button>
                          <button
                            type="button"
                            aria-label={`Roast ${goal.title}`}
                            onClick={() => roast(goal)}
                            className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                          >
                            🔥 Roast me
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${goal.title}`}
                            onClick={() => remove(goal.id)}
                            className="ml-auto text-muted-foreground hover:text-foreground"
                          >
                            Remove
                          </button>
                        </div>
                        {r && (
                          <div
                            data-testid="roast"
                            className="mt-3 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm"
                          >
                            {r.loading ? (
                              <p className="text-muted-foreground">Warming up the roast…</p>
                            ) : (
                              <>
                                <p className="font-serif text-base italic">"{r.roast}"</p>
                                <p className="mt-2 text-primary">{r.pep}</p>
                                <p className="mt-2 text-xs text-muted-foreground">Sample roast</p>
                              </>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
