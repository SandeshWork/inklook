import { Slot } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn/ui Button, themed for InkLook: square-ish corners, a hard ink
// shadow on the main variants, press-down on click.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold tracking-tight transition-[transform,box-shadow,background-color,color] duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-[18px] shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground border-2 border-ink shadow-[3px_3px_0_var(--blue)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_var(--blue)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        brand:
          "bg-brand text-white border-2 border-ink shadow-[3px_3px_0_var(--ink)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_var(--ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        outline:
          "bg-card text-foreground border-2 border-ink shadow-[3px_3px_0_var(--ink)] hover:bg-secondary hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_var(--ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        secondary: "bg-secondary text-secondary-foreground border border-border hover:bg-[#e2ded6]",
        ghost: "hover:bg-secondary text-foreground",
        link: "text-foreground underline-offset-4 underline decoration-2 decoration-brand hover:decoration-ink",
      },
      size: {
        default: "h-12 px-6 text-base rounded-md",
        sm: "h-11 px-4 text-sm rounded-md",
        lg: "h-14 px-8 text-lg rounded-md",
        icon: "size-11 rounded-md",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants };
