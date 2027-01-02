"use client";

import { useId, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type SegmentedControlProps<T extends string> = {
  value: T;
  onChange: (value: T) => void;
  options: readonly { value: T; label: ReactNode }[];
  label: string;
  tone?: "light" | "dark";
  compact?: boolean;
};

export function SegmentedControl<T extends string>({ value, onChange, options, label, tone = "light", compact = false }: SegmentedControlProps<T>) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  return (
    <div className="ui-segmented" data-tone={tone} data-compact={compact || undefined} role="group" aria-label={label}>
      {options.map((option) => (
        <button type="button" key={option.value} aria-pressed={value === option.value} onClick={() => onChange(option.value)}>
          {value === option.value && <motion.span className="ui-segmented-indicator" layoutId={`segment-${id}`} transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 390, damping: 34 }} />}
          <span className="ui-segmented-label">{option.label}</span>
        </button>
      ))}
    </div>
  );
}
