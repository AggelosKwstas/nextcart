import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export default function Notifications() {
  return (
    <Button variant="outline" size="icon" aria-label="Notifications">
      <Bell />
    </Button>
  );
}
