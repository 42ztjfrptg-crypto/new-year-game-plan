import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function PrototypeNav({ label, className }: { label: string; className?: string }) {
  return (
    <nav className={cn("flex items-center justify-between gap-4 text-sm", className)}>
      <Link to="/" className="underline-offset-4 hover:underline">
        ← All prototypes
      </Link>
      <span className="opacity-70">{label}</span>
    </nav>
  );
}
