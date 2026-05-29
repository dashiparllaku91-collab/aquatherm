import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-zinc-200/80 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-emerald-200/80 hover:shadow-[0_24px_70px_rgba(15,23,42,0.11)] dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-black/20 dark:hover:border-emerald-400/30",
        className,
      )}
    >
      {children}
    </div>
  );
}
