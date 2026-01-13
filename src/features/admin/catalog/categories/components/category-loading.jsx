import { Spinner } from "@/components/ui/spinner";

export default function CategoryLoading() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-md">
      <Spinner className="size-8 text-primary" />
    </div>
  );
}
