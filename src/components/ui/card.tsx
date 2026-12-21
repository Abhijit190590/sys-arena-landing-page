import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "spotlight tilt relative overflow-hidden rounded-2xl border border-line glass-surface p-6 transition duration-300",
        "hover:-translate-y-1 hover:border-lavender/40 hover:shadow-glow motion-reduce:hover:translate-y-0",
        // Thin highlight along the top edge on hover.
        "before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-lavender before:to-transparent before:opacity-0 before:transition-opacity hover:before:opacity-100",
        className,
      )}
      {...props}
    />
  );
}
