"use client";

import { Check, ChevronDown, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { cn } from "@/utils/cn";

const options = [
  { value: "sq", label: "Shqip" },
  { value: "en", label: "English" },
] as const;

export function LanguageToggle({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const active = options.find((option) => option.value === language) ?? options[0];

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={t.nav.languageLabel}
        aria-expanded={open}
        className={cn(
          "inline-flex min-h-10 items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-800 shadow-sm transition hover:border-emerald-200 hover:text-emerald-700 dark:border-white/10 dark:bg-white/8 dark:text-zinc-100 dark:hover:border-emerald-300/30 dark:hover:text-emerald-300",
          compact ? "min-w-[122px] justify-between" : "min-w-[150px] justify-between px-4",
        )}
      >
        <span className="inline-flex items-center gap-2">
          <Languages className="h-4 w-4" />
          <span>{active.label}</span>
        </span>
        <ChevronDown
          className={cn("h-4 w-4 text-zinc-400 transition", open && "rotate-180")}
        />
      </button>

      {open ? (
        <div
          className={cn(
            "absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-2xl shadow-zinc-950/12 dark:border-white/10 dark:bg-zinc-950 dark:shadow-black/30",
            compact ? "right-0 min-w-[122px]" : "left-0 min-w-[150px]",
          )}
        >
          {options.map((option) => {
            const isActive = option.value === language;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setLanguage(option.value);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"
                    : "text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-white/8",
                )}
              >
                <span>{option.label}</span>
                {isActive ? <Check className="h-4 w-4" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
