import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { type LucideIcon } from "lucide-react";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full px-3.5 py-1.5 text-xs font-bold capitalize whitespace-nowrap focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:opacity-80",
        secondary:
          "border border-border-subtle bg-secondary text-secondary-foreground [a]:hover:opacity-80",
        success:
          "bg-success/10 text-success dark:bg-success/20 [a]:hover:opacity-80",
        warning:
          "bg-warning/10 text-warning dark:bg-warning/20 [a]:hover:opacity-80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 [a]:hover:opacity-80",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-muted hover:text-muted-foreground",
        ghost:
          "bg-transparent hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "bg-transparent underline-offset-4 hover:underline",
      },
      state: {
        black: "gap-1 border-[0.5px] border-solid border-[var(--badge-background-black)] bg-[var(--badge-background-black)] font-[family-name:var(--font-badge)] text-[var(--badge-foreground-black)] shadow-[var(--badge-shadow-black)] data-[size=sm]:px-2",
        Danger: "gap-1 border-[0.5px] border-solid border-[var(--badge-background-danger)] bg-[var(--badge-background-danger)] font-[family-name:var(--font-badge)] text-[var(--badge-foreground-danger)] shadow-[var(--badge-shadow-danger)]",
        Warning: "gap-1 border-[0.5px] border-solid border-[var(--badge-background-warning)] bg-[var(--badge-background-warning)] font-[family-name:var(--font-badge)] text-[var(--badge-foreground-warning)] shadow-[var(--badge-shadow-warning)]",
        sucessful: "gap-1 border-[0.5px] border-solid border-[var(--badge-background-successful)] bg-[var(--badge-background-successful)] font-[family-name:var(--font-badge)] text-[var(--badge-foreground-successful)] shadow-[var(--badge-shadow-successful)]",
        green: "gap-1 border-[0.5px] border-solid border-[var(--badge-background-green)] bg-[var(--badge-background-green)] font-[family-name:var(--font-badge)] text-[var(--badge-foreground-green)] shadow-[var(--badge-shadow-green)]",
      },
      size: {
        sm: "px-[var(--badge-padding-sm)] py-1 text-[10px] font-medium normal-case [&>svg]:size-3",
        md: "px-[var(--badge-padding-md)] py-1 text-xs font-semibold normal-case [&>svg]:size-3.5",
        lg: "px-[var(--badge-padding-lg)] py-1 text-sm font-bold normal-case [&>svg]:size-4",
      },
      desktopSize: {
        lg: "md:px-[var(--badge-padding-lg)] md:py-1 md:text-sm md:font-bold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  state,
  size,
  desktopSize,
  asChild = false,
  dot = false,
  icon: Icon,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    state?: "black" | "Danger" | "Warning" | "sucessful" | "green";
    size?: "sm" | "md" | "lg";
    desktopSize?: "lg";
    asChild?: boolean;
    dot?: boolean;
    icon?: LucideIcon;
  }) {
  const Comp = asChild ? Slot.Root : "span";

  if (asChild) {
    return (
      <Comp
        data-slot="badge"
        data-variant={variant}
        data-state={state}
        data-size={size}
        data-desktop-size={desktopSize}
        className={cn(badgeVariants({ variant, state, size, desktopSize }), className)}
        {...props}
      >
        {children}
      </Comp>
    );
  }

  return (
    <span
      data-slot="badge"
      data-variant={variant}
      data-state={state}
      data-size={size}
      data-desktop-size={desktopSize}
      className={cn(badgeVariants({ variant, state, size, desktopSize }), className)}
      {...props}
    >
      {dot ? (
        <span
          className="size-2 shrink-0 rounded-full bg-current"
          aria-hidden="true"
        />
      ) : null}
      {state === "black" ? (
        <svg
          aria-hidden="true"
          className={`shrink-0 ${size === "lg" ? "size-4" : size === "md" ? "h-[14px] w-[13px]" : "h-3 w-[11px]"} ${desktopSize === "lg" && size !== "lg" ? "md:h-[14px] md:w-[13px]" : ""}`}
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6.12493 5.13202C5.45993 5.13202 4.91895 5.65138 4.91895 6.28978C4.91895 6.92818 5.45993 7.44754 6.12493 7.44754C6.78993 7.44754 7.33092 6.92818 7.33092 6.28978C7.33092 5.65138 6.78993 5.13202 6.12493 5.13202Z" fillRule="evenodd" clipRule="evenodd" fill="#F5850A" />
          <path d="M6.125 8.16767C5.0465 8.16767 4.16902 7.32527 4.16902 6.28991C4.16902 5.25455 5.0465 4.41215 6.125 4.41215C7.2035 4.41215 8.081 5.25455 8.081 6.28991C8.081 7.32527 7.2035 8.16767 6.125 8.16767ZM6.125 2.54495C3.42402 2.54495 1.24902 4.59359 1.24902 6.28991C1.24902 7.98623 3.42402 10.0349 6.125 10.0349C8.826 10.0349 11.001 7.98623 11.001 6.28991C11.001 4.59359 8.826 2.54495 6.125 2.54495Z" fillRule="evenodd" clipRule="evenodd" fill="#F5850A" />
        </svg>
      ) : state === "Danger" ? (
        <svg
          aria-hidden="true"
          className={`h-[10px] w-3 shrink-0 ${desktopSize === "lg" && size !== "lg" ? "md:h-[10px] md:w-3" : ""}`}
          viewBox="0 0 12 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.869 9.63078C4.811 9.57428 4.563 9.36094 4.359 9.1622C3.076 7.99708 0.976 4.95762 0.335 3.36678C0.232 3.12518 0.014 2.51437 0 2.18802C0 1.8753 0.072 1.5772 0.218 1.29274C0.422 0.938139 0.743 0.653678 1.122 0.497808C1.385 0.397467 2.172 0.241598 2.186 0.241598C3.047 0.0857282 4.446 0 5.992 0C7.465 0 8.807 0.0857282 9.681 0.213346C9.695 0.227959 10.673 0.383829 11.008 0.554311C11.62 0.867024 12 1.47784 12 2.13151V2.18802C11.985 2.61374 11.605 3.50901 11.591 3.50901C10.949 5.01413 8.952 7.98344 7.625 9.17681C7.625 9.17681 7.284 9.51291 7.071 9.65904C6.765 9.88699 6.386 10 6.007 10C5.584 10 5.19 9.87238 4.869 9.63078Z"
            fill="#F24F67"
          />
        </svg>
      ) : state === "Warning" ? (
        <svg
          aria-hidden="true"
          className={`shrink-0 ${size === "lg" ? "h-3 w-[13px]" : size === "md" ? "h-[10px] w-3" : "h-2 w-[9px]"} ${desktopSize === "lg" && size !== "lg" ? "md:h-3 md:w-[13px]" : ""}`}
          viewBox="0 0 13 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.57898 8.11699H3.41137C3.1452 8.11699 2.92918 7.91233 2.92918 7.66017C2.92918 7.408 3.1452 7.20334 3.41137 7.20334H9.57898C9.84516 7.20334 10.0612 7.408 10.0612 7.66017C10.0612 7.91233 9.84516 8.11699 9.57898 8.11699ZM11.8312 3.10897C11.1259 2.38901 10.2264 2.40607 9.43368 2.41947C8.9367 2.428 8.46672 2.43713 8.13111 2.25562C7.71642 2.03208 7.57305 1.7787 7.40653 1.4845C7.22265 1.15924 7.01435 0.790737 6.44793 0.500805C5.40253 -0.0327659 4.17517 -0.136922 2.58585 0.173719C1.01518 0.478269 0 1.79697 0 3.5329V7.22771C0 11.6571 2.69451 12 6.5 12C10.1827 12 13 11.6485 13 7.21126C13 6.12402 13 4.30402 11.8312 3.10897Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="#D946EF"
          />
        </svg>
      ) : state === "sucessful" ? (
        <svg
          aria-hidden="true"
          className={`shrink-0 ${size === "lg" ? "size-4" : size === "md" ? "size-3.5" : "size-3"} ${desktopSize === "lg" && size !== "lg" ? "md:size-4" : ""}`}
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6.00001 1.87467C5.49701 1.87467 4.77903 3.32417 4.70703 5.62465H7.29301C7.22101 3.32417 6.50301 1.87467 6.00001 1.87467Z" fillRule="evenodd" clipRule="evenodd" fill="#1E88FF" />
          <path d="M4.70703 6.37465C4.77903 8.67515 5.49702 10.1247 6.00002 10.1247C6.50302 10.1247 7.22102 8.67515 7.29302 6.37465H4.70703Z" fillRule="evenodd" clipRule="evenodd" fill="#1E88FF" />
          <path d="M8.04364 5.62465H10.7316C10.5536 3.36565 8.79164 1.54766 6.55664 1.28516C7.47914 1.82466 7.98564 3.69065 8.04364 5.62465Z" fillRule="evenodd" clipRule="evenodd" fill="#1E88FF" />
          <path d="M3.95655 5.62465C4.01455 3.69065 4.52105 1.82466 5.44356 1.28516C3.20855 1.54766 1.44655 3.36565 1.26855 5.62465H3.95655Z" fillRule="evenodd" clipRule="evenodd" fill="#1E88FF" />
          <path d="M8.04364 6.37465C7.98564 8.30865 7.47914 10.1747 6.55664 10.7142C8.79164 10.4517 10.5536 8.63365 10.7316 6.37465H8.04364Z" fillRule="evenodd" clipRule="evenodd" fill="#1E88FF" />
          <path d="M3.95655 6.37465H1.26855C1.44655 8.63365 3.20855 10.4517 5.44356 10.7142C4.52105 10.1747 4.01455 8.30865 3.95655 6.37465Z" fillRule="evenodd" clipRule="evenodd" fill="#1E88FF" />
        </svg>
      ) : state === "green" ? (
        <svg
          aria-hidden="true"
          className={`shrink-0 ${size === "lg" ? "h-[10px] w-3" : size === "md" ? "h-2 w-[9.6px]" : "h-[6px] w-[7.2px]"} ${desktopSize === "lg" && size !== "lg" ? "md:h-[10px] md:w-3" : ""}`}
          viewBox="0 0 8 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M4.2786 0.221529C4.3134 0.255431 4.4622 0.383439 4.5846 0.502679C5.3544 1.20175 6.6144 3.02543 6.999 3.97993C7.0608 4.12489 7.1916 4.49138 7.2 4.68719C7.2 4.87482 7.1568 5.05368 7.0692 5.22435C6.9468 5.43712 6.7542 5.60779 6.5268 5.70131C6.369 5.76152 5.8968 5.85504 5.8884 5.85504C5.3718 5.94856 4.5324 6 3.6048 6C2.721 6 1.9158 5.94856 1.3914 5.87199C1.383 5.86322 0.7962 5.7697 0.5952 5.66741C0.228 5.47979 0 5.1133 0 4.72109V4.68719C0.009 4.43176 0.237 3.89459 0.2454 3.89459C0.6306 2.99152 1.8288 1.20994 2.625 0.493911C2.625 0.493911 2.8296 0.292255 2.9574 0.204579C3.141 0.0678032 3.3684 0 3.5958 0C3.8496 0 4.086 0.0765709 4.2786 0.221529Z" fill="#00C950" />
        </svg>
      ) : Icon ? (
        <Icon aria-hidden="true" />
      ) : null}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
