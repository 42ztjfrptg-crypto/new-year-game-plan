import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Resolve 2027 — pick a prototype" },
      {
        name: "description",
        content: "Three takes on a New Year goals planner that roasts and motivates you.",
      },
      { property: "og:title", content: "Resolve 2027 — pick a prototype" },
      {
        property: "og:description",
        content: "Three takes on a New Year goals planner that roasts and motivates you.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="theme-journal min-h-screen bg-background px-5 py-12 text-foreground sm:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Resolve 2027 · prototypes
        </p>
        <h1 className="mt-3 max-w-2xl font-serif text-4xl leading-tight font-semibold sm:text-6xl">
          Three ways to plan your year. Pick the one that feels like you.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Each one has the same sample goals: add your own, move them along, and tap roast to
          get teased and then cheered on. The roasts are sample lines for now.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Link
            to="/midnight"
            className="theme-midnight group flex min-h-80 flex-col justify-between rounded-3xl bg-background bg-night p-6 text-foreground transition-transform hover:-translate-y-1"
          >
            <div>
              <p className="text-xs tracking-[0.25em] text-primary uppercase">Prototype 1</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold">Midnight</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Dark and celebratory. Goals grouped by area, with a countdown and progress up
                top.
              </p>
            </div>
            <div className="space-y-2">
              <div className="rounded-xl border border-border bg-card px-3 py-2 text-sm">
                Run a half marathon
              </div>
              <div className="rounded-xl border border-primary/40 bg-card px-3 py-2 text-sm text-primary">
                "Bold plan…"
              </div>
              <span className="inline-block pt-2 text-sm font-medium text-primary">
                Open Midnight →
              </span>
            </div>
          </Link>

          <Link
            to="/journal"
            className="theme-journal group flex min-h-80 flex-col justify-between rounded-sm border border-border bg-card p-6 text-foreground shadow-lg transition-transform hover:-translate-y-1"
          >
            <div>
              <p className="text-xs tracking-[0.25em] text-primary uppercase">Prototype 2</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold italic">Journal</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Calm and personal. One handwritten-feeling list, with roasts scribbled in the
                margin.
              </p>
            </div>
            <div>
              <p className="border-b border-border py-2 font-serif">1. Read 12 books</p>
              <p className="py-2 font-hand text-xl text-primary">page 14 since summer, huh?</p>
              <span className="inline-block pt-2 text-sm font-medium text-primary">
                Open Journal →
              </span>
            </div>
          </Link>

          <Link
            to="/board"
            className="theme-board group flex min-h-80 flex-col justify-between rounded-xl border-2 border-border bg-background p-6 text-foreground shadow-hard transition-transform hover:-translate-y-1"
          >
            <div>
              <p className="font-grotesk text-xs font-bold tracking-[0.25em] uppercase">
                Prototype 3
              </p>
              <h2 className="mt-2 font-grotesk text-3xl font-bold">Board</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Loud and playful. Three columns: Ideas, In progress, Done, with roasts as
                chat bubbles.
              </p>
            </div>
            <div>
              <div className="flex gap-2">
                <span className="rounded-md border-2 border-border bg-card px-2 py-1 text-xs font-bold">
                  Ideas
                </span>
                <span className="rounded-md border-2 border-border bg-secondary px-2 py-1 text-xs font-bold">
                  In progress
                </span>
                <span className="rounded-md border-2 border-border bg-accent px-2 py-1 text-xs font-bold">
                  Done
                </span>
              </div>
              <span className="inline-block pt-4 font-grotesk text-sm font-bold">
                Open Board →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
