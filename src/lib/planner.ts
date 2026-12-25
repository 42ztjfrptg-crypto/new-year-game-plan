// Sample data and pure rules for the planner. The roasts are canned for now;
// an AI service replaces pickRoast later.
export const CATEGORIES = ["Health", "Money", "Career", "Mind", "Fun"] as const;
export type Category = (typeof CATEGORIES)[number];

export const STATUSES = ["idea", "doing", "done"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  idea: "Idea",
  doing: "In progress",
  done: "Done",
};

export type Goal = {
  id: string;
  title: string;
  category: Category;
  status: Status;
};

export type Roast = { roast: string; pep: string };

export const MOCK_GOALS: Goal[] = [
  { id: "g1", title: "Run a half marathon by June", category: "Health", status: "doing" },
  { id: "g2", title: "Sleep before midnight on weekdays", category: "Health", status: "idea" },
  { id: "g3", title: "Save 3 months of rent", category: "Money", status: "doing" },
  { id: "g4", title: "Cancel subscriptions I forgot I had", category: "Money", status: "done" },
  { id: "g5", title: "Ship a side project people actually use", category: "Career", status: "idea" },
  { id: "g6", title: "Read 12 books, one a month", category: "Mind", status: "doing" },
  { id: "g7", title: "Learn enough Italian to order dinner", category: "Mind", status: "idea" },
  { id: "g8", title: "Take one trip with no laptop", category: "Fun", status: "idea" },
];

const ROASTS: Record<Category, Roast[]> = {
  Health: [
    {
      roast: "Bold plan from someone whose running shoes still have the price tag on.",
      pep: "But you only need one short run this week to prove me wrong. Lace up.",
    },
    {
      roast: "Your gym membership called. It says it misses you, whoever you are.",
      pep: "Ten minutes today beats a perfect plan in March. Start small, start now.",
    },
    {
      roast: "Ah yes, the annual January athlete. See you again on February 3rd?",
      pep: "Be the one who shows up in week six. That's where it actually counts.",
    },
  ],
  Money: [
    {
      roast: "Saving money, says the person with three coffee apps on the home screen.",
      pep: "Move a small amount the day you get paid and you won't even miss it.",
    },
    {
      roast: "Your budget is less of a plan and more of a rumour.",
      pep: "One honest look at last month's spending and you're already ahead of most.",
    },
    {
      roast: "Financial freedom, starting right after this one last online order.",
      pep: "Pick one number for March and chase only that. You've got this.",
    },
  ],
  Career: [
    {
      roast: "Another side project? The other four are still waiting for a second commit.",
      pep: "Shrink it until it's embarrassing, then ship that. Momentum does the rest.",
    },
    {
      roast: "Big career energy for someone whose to-do list is mostly 'update to-do list'.",
      pep: "Block one hour this week for the scary part. Just the scary part.",
    },
    {
      roast: "'This is my year' — you, every year, with growing confidence and equal results.",
      pep: "This time write down the first step. It's smaller than you think.",
    },
  ],
  Mind: [
    {
      roast: "Twelve books? Your bookmark has been on page 14 since summer.",
      pep: "Ten pages before bed. That's a book a month without even trying.",
    },
    {
      roast: "Learning a language, one abandoned streak at a time.",
      pep: "Five minutes a day is boring and it works. Be boring. Win anyway.",
    },
    {
      roast: "Self-improvement plan detected. Estimated lifespan: one long weekend.",
      pep: "Tie it to something you already do daily and it'll outlive January.",
    },
  ],
  Fun: [
    {
      roast: "You need a written goal to have fun. Let that sink in.",
      pep: "Honestly? Putting it on the list is how it finally happens. Book it.",
    },
    {
      roast: "No laptop on a trip? You'll be checking email from the airport toilet.",
      pep: "Pick the dates today. Future you is already grateful.",
    },
    {
      roast: "A hobby! Can't wait to see the gear you buy and never use.",
      pep: "Borrow first, play once, then decide. Fun doesn't need a budget.",
    },
  ],
};

const FALLBACK: Roast = {
  roast: "I'd roast this, but it's already well done.",
  pep: "Go make it real.",
};

/** Canned roast for a goal; `attempt` rotates through the options on repeat taps. */
export function pickRoast(goal: Pick<Goal, "title" | "category">, attempt = 0): Roast {
  const list = ROASTS[goal.category];
  return list[(goal.title.length + attempt) % list.length] ?? FALLBACK;
}

/** Share of goals that are done, as a whole percent. */
export function completionPercent(goals: Goal[]): number {
  if (goals.length === 0) return 0;
  const done = goals.filter((g) => g.status === "done").length;
  return Math.round((done / goals.length) * 100);
}

export function nextStatus(status: Status): Status {
  return STATUSES[(STATUSES.indexOf(status) + 1) % STATUSES.length] ?? "idea";
}
