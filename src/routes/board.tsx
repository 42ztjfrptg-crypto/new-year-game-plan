import { createFileRoute } from "@tanstack/react-router";
import { GoalForm } from "@/components/planner/goal-form";
import { PrototypeNav } from "@/components/planner/prototype-nav";
import { usePlanner } from "@/hooks/use-planner";
import { STATUSES, STATUS_LABEL, completionPercent, type Status } from "@/lib/planner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/board")({
  head: () => ({
    meta: [
      { title: "Board — Resolve 2027 prototype" },
      { name: "description", content: "A loud, playful board take on the 2027 goals planner." },
      { property: "og:title", content: "Board — Resolve 2027 prototype" },
      {
        property: "og:description",
        content: "A loud, playful board take on the 2027 goals planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Board,
});

const COLUMN_TITLE: Record<Status, string> = {
  idea: "Ideas",
  doing: "In progress",
  done: "Done",
};
const COLUMN_TONE: Record<Status, string> = {
  idea: "bg-card",
  doing: "bg-secondary",
  done: "bg-accent",
};

const box = "rounded-lg border-2 border-border shadow-hard";
const press =
  "transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none";

function Board() {
  const { goals, roasts, add, setStatus, remove, roast } = usePlanner();

  return (
    <main className="theme-board min-h-screen bg-background px-5 py-8 font-grotesk text-foreground">
      <div className="mx-auto max-w-6xl">
        <PrototypeNav label="Prototype 3 · Board" className="font-bold" />

        <header className="mt-8 grid gap-6 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-end">
          <div>
            <h1 className="text-6xl leading-[1.1] font-bold tracking-tight sm:text-8xl">
              2027:
              <br />
              <span className="bg-primary px-2 text-primary-foreground">no excuses.</span>
            </h1>
            <p className="mt-4 font-sans font-medium">
              {completionPercent(goals)}% done · move things right, get roasted on the way.
            </p>
          </div>
          <GoalForm
            onAdd={add}
            placeholder="Big idea goes here"
            className={cn(box, "bg-card p-4")}
            inputClassName="rounded-md border-2 border-border bg-card px-3 py-2 font-sans placeholder:text-muted-foreground focus:bg-muted"
            buttonClassName={cn(
              box,
              press,
              "bg-primary px-4 py-2 font-bold text-primary-foreground",
            )}
            chipClassName="rounded-full border-2 border-border bg-card px-3 py-0.5 text-sm font-bold"
            chipActiveClassName="bg-foreground text-background"
          />
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STATUSES.map((status, col) => {
            const list = goals.filter((g) => g.status === status);
            const left = STATUSES[col - 1];
            const right = STATUSES[col + 1];
            return (
              <section key={status} aria-label={COLUMN_TITLE[status]}>
                <h2
                  className={cn(
                    box,
                    COLUMN_TONE[status],
                    "flex items-center justify-between px-4 py-2 text-xl font-bold",
                  )}
                >
                  {COLUMN_TITLE[status]}
                  <span className="text-sm">{list.length}</span>
                </h2>
                <ul className="mt-4 space-y-4">
                  {list.length === 0 && (
                    <li className="rounded-lg border-2 border-dashed border-border p-4 font-sans text-sm">
                      Nothing here yet.
                    </li>
                  )}
                  {list.map((goal) => {
                    const r = roasts[goal.id];
                    return (
                      <li key={goal.id} className={cn(box, "bg-card p-4")}>
                        <span className="rounded-full border-2 border-border bg-muted px-2 py-0.5 text-xs font-bold uppercase">
                          {goal.category}
                        </span>
                        <p className="mt-2 text-lg leading-snug font-bold">{goal.title}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2 font-sans text-sm font-semibold">
                          {left && (
                            <button
                              type="button"
                              aria-label={`Move ${goal.title} to ${STATUS_LABEL[left]}`}
                              onClick={() => setStatus(goal.id, left)}
                              className="rounded-md border-2 border-border px-2 py-1 hover:bg-muted"
                            >
                              ←
                            </button>
                          )}
                          {right && (
                            <button
                              type="button"
                              aria-label={`Move ${goal.title} to ${STATUS_LABEL[right]}`}
                              onClick={() => setStatus(goal.id, right)}
                              className="rounded-md border-2 border-border px-2 py-1 hover:bg-muted"
                            >
                              →
                            </button>
                          )}
                          <button
                            type="button"
                            aria-label={`Roast ${goal.title}`}
                            onClick={() => roast(goal)}
                            className="rounded-md border-2 border-border bg-primary px-3 py-1 text-primary-foreground"
                          >
                            Roast it 🔥
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${goal.title}`}
                            onClick={() => remove(goal.id)}
                            className="ml-auto underline underline-offset-2"
                          >
                            Bin
                          </button>
                        </div>
                        {r && (
                          <div data-testid="roast" className="mt-4 space-y-2 font-sans text-sm">
                            {r.loading ? (
                              <p className="w-fit rounded-2xl rounded-bl-none border-2 border-border bg-muted px-3 py-2">
                                typing…
                              </p>
                            ) : (
                              <>
                                <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-none border-2 border-border bg-muted px-3 py-2">
                                  {r.roast}
                                </p>
                                <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-none border-2 border-border bg-secondary px-3 py-2 font-semibold">
                                  {r.pep}
                                </p>
                                <p className="text-xs text-muted-foreground">Sample roast</p>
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
