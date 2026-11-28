"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const sortOptions = [
  { value: "relevance", label: "Most relevant" },
  { value: "recent", label: "Recently Added" },
  { value: "size", label: "Largest Size" },
  { value: "seeders", label: "Most Seeders" },
] as const;

const menuVariants = {
  closed: {
    opacity: 0,
    scaleY: 0.92,
    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const },
  },
  open: {
    opacity: 1,
    scaleY: 1,
    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const optionVariants = {
  closed: { opacity: 0, scale: 0.96, y: 4 },
  open: { opacity: 1, scale: 1, y: 0 },
};

function SortArrow({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`size-3 shrink-0 transition-none ${open ? "" : "rotate-180"}`}
      viewBox="0 0 12 10"
      fill="none"
    >
      <path d="M7.131 0.369216C7.189 0.425718 7.437 0.639065 7.641 0.837798C8.924 2.00292 11.024 5.04238 11.665 6.63322C11.768 6.87482 11.986 7.48563 12 7.81198C12 8.1247 11.928 8.4228 11.782 8.70726C11.578 9.06186 11.257 9.34632 10.878 9.50219C10.615 9.60253 9.828 9.7584 9.814 9.7584C8.953 9.91427 7.554 10 6.008 10C4.535 10 3.193 9.91427 2.319 9.78665C2.305 9.77204 1.327 9.61617 0.992001 9.44569C0.38 9.13298 0 8.52216 0 7.86849V7.81198C0.0150003 7.38626 0.395001 6.49099 0.409001 6.49099C1.051 4.98587 3.048 2.01656 4.375 0.823186C4.375 0.823186 4.716 0.487092 4.929 0.340964C5.235 0.113006 5.614 0 5.993 0C6.416 0 6.81 0.127618 7.131 0.369216Z" fill="black" />
    </svg>
  );
}

function SelectedMark() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.45286 4.25764L4.89516 6.81318C4.81924 6.8891 4.71693 6.93164 4.60978 6.93164C4.50262 6.93164 4.39978 6.8891 4.32385 6.81318L3.04716 5.53541C2.88939 5.37764 2.88939 5.12187 3.04716 4.9641C3.20547 4.80633 3.46124 4.80741 3.61847 4.9641L4.60978 5.95649L6.88155 3.68631C7.03932 3.52854 7.29509 3.52908 7.45286 3.68631C7.61063 3.84408 7.61063 4.09987 7.45286 4.25764ZM5.25001 0C1.37416 0 0 1.37416 0 5.25002C0 9.12588 1.37416 10.5 5.25001 10.5C9.12586 10.5 10.5 9.12588 10.5 5.25002C10.5 1.37416 9.12586 0 5.25001 0Z" fillRule="evenodd" clipRule="evenodd" fill="black" />
    </svg>
  );
}

export function ResultsSortSelector({ defaultValue }: { defaultValue: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption =
    sortOptions.find((option) => option.value === defaultValue) ?? sortOptions[3];

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    params.set("page", "1");
    setIsOpen(false);
    router.push(`/results?${params.toString()}`);
  };

  return (
    <div ref={rootRef} className="relative z-30 w-[170px]">
      <button
        type="button"
        aria-label="Sort results"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-auto w-full items-center justify-between gap-0 rounded-[18px] border border-selection-border bg-selection-field p-3 text-left text-sm font-normal text-selection-content outline-none focus-visible:ring-4 focus-visible:ring-focus md:h-[55px] md:px-4 md:py-4"
      >
        <span className="whitespace-nowrap">{selectedOption.label}</span>
        <SortArrow open={isOpen} />
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-label="Sort results"
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            style={{ transformOrigin: "top center" }}
            className="absolute left-0 top-full mt-1 flex w-full flex-col gap-1 rounded-[18px] border border-selection-border bg-selection-field p-2 shadow-[-8px_8px_15px_0_rgba(0,0,0,0.1)] md:gap-2 md:px-2 md:py-4"
          >
            {sortOptions.map((option) => {
              const isSelected = option.value === selectedOption.value;
              return (
                <motion.button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => selectSort(option.value)}
                  variants={optionVariants}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium text-selection-content outline-none hover:bg-bg-hover focus-visible:bg-bg-hover md:py-1.5 md:text-base ${isSelected ? "bg-selection-option" : "bg-transparent"}`}
                >
                  <span className="whitespace-nowrap">{option.label}</span>
                  {isSelected ? <SelectedMark /> : null}
                </motion.button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
