import { Heart } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export function HeartCheckbox() {
  return (
    <Toggle
      aria-label="Add to favorites"
      className="rounded-full w-10 h-10 data-[state=on]:text-rose-500 group"
    >
      <Heart className="h-5 w-5 group-data-[state=on]:fill-current" />
    </Toggle>
  );
}
