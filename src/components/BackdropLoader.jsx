import { Spinner } from "@/components/ui/spinner";

export function BackdropLoader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm">
      <div className="relative">
        <div className="absolute -inset-4 rounded-full" />
        <div className="relative flex items-center justify-center rounded-full bg-background p-6 shadow-2xl ring-1 ring-border/50">
          <Spinner className="size-10 text-primary" />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-1">
        <span className="text-sm font-medium text-muted-foreground">
          Loading
        </span>
      </div>
    </div>
  );
}
