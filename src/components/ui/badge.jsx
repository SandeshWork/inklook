import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[0.72rem] font-bold uppercase tracking-[0.1em] whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-ink bg-card text-foreground",
        solid: "border-ink bg-ink text-paper",
        brand: "border-transparent bg-[color:var(--blue-soft)] text-accent-foreground",
        sage: "border-transparent bg-[color:var(--green-soft)] text-[#2f5240]",
        outline: "border-border text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({ className, variant, ...props }) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

// eslint-disable-next-line react-refresh/only-export-components
export { Badge, badgeVariants };
