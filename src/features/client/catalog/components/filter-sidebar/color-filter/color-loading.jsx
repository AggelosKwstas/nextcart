import { Spinner } from "@/components/ui/spinner";

export default function ColorLoading() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <Spinner className="size-8 text-primary" />
    </div>
  );
}
