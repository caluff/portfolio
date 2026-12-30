"use client";

import {useLayoutEffect, useSyncExternalStore} from "react";

import {Button} from "@/components/ui/button";
import {coverAccents, type CoverAccent} from "@/data/cover";
import {cn} from "@/lib/utils";

type CoverAccentSelectorProps = {
  ariaLabel: string;
  labels: readonly string[];
};

const accentClasses: Record<CoverAccent, string> = {
  cyan: "border-cover-accent-cyan after:bg-cover-accent-cyan",
  orange: "border-cover-accent-orange after:bg-cover-accent-orange",
  purple: "border-cover-accent-purple after:bg-cover-accent-purple",
};

// Locale layouts remount, but the accent belongs to the current browser tab.
let currentAccent: CoverAccent = coverAccents[0];
const listeners = new Set<() => void>();

function subscribeToAccent(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function selectAccent(accent: CoverAccent) {
  currentAccent = accent;
  listeners.forEach((notify) => notify());
}

export function CoverAccentSelector({ariaLabel, labels}: CoverAccentSelectorProps) {
  const selectedAccent = useSyncExternalStore(
    subscribeToAccent,
    () => currentAccent,
    () => coverAccents[0],
  );

  useLayoutEffect(() => {
    document.documentElement.dataset.coverAccent = selectedAccent;
  }, [selectedAccent]);

  return (
    <div
      aria-label={ariaLabel}
      className="absolute bottom-2 left-2 z-10 flex items-center gap-1"
      role="group"
    >
      {coverAccents.map((accent, index) => (
        <Button
          aria-label={labels[index]}
          aria-pressed={accent === selectedAccent}
          className="bg-transparent hover:bg-background/10"
          key={accent}
          onClick={() => selectAccent(accent)}
          size="icon-xs"
          title={labels[index]}
          type="button"
          variant="ghost"
        >
          <span
            className={cn(
              "size-3 rounded-full border p-0.5 after:block after:size-full after:rounded-full",
              accentClasses[accent],
              accent !== selectedAccent && "border-transparent",
            )}
            aria-hidden="true"
          />
        </Button>
      ))}
    </div>
  );
}
