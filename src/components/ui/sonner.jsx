import { Toaster as Sonner } from "sonner";

function Toaster(props) {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "!bg-card !text-foreground !border-2 !border-ink !shadow-[4px_4px_0_var(--ink)] !rounded-md !font-sans",
          description: "!text-muted-foreground",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
