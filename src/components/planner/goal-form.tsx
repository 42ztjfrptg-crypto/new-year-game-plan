import { useState, type FormEvent } from "react";
import { CATEGORIES, type Category } from "@/lib/planner";
import { cn } from "@/lib/utils";

type Props = {
  onAdd: (title: string, category: Category) => void;
  placeholder?: string;
  buttonLabel?: string;
  className?: string;
  inputClassName?: string;
  chipClassName?: string;
  chipActiveClassName?: string;
  buttonClassName?: string;
};

export function GoalForm({
  onAdd,
  placeholder = "A new goal for 2027…",
  buttonLabel = "Add goal",
  className,
  inputClassName,
  chipClassName,
  chipActiveClassName,
  buttonClassName,
}: Props) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("Health");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, category);
    setTitle("");
  }

  return (
    <form onSubmit={submit} className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          aria-label="New goal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={placeholder}
          className={cn("min-w-0 flex-1 outline-hidden", inputClassName)}
        />
        <button type="submit" className={cn("shrink-0", buttonClassName)}>
          {buttonLabel}
        </button>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Area">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
            className={cn(chipClassName, c === category && chipActiveClassName)}
          >
            {c}
          </button>
        ))}
      </div>
    </form>
  );
}
