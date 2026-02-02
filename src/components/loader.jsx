import { Spinner } from "@/components/ui/spinner";

export default function Loader() {
  return (
    <div
      className="flex items-center justify-center min-h-[400px]"
      data-testid="loader"
    >
      <Spinner className="size-8 text-primary" />
    </div>
  );
}
