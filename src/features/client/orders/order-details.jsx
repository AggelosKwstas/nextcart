import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function OrderDetails() {
  return (
    <div className="p-6 space-y-4 border shadow-sm rounded-xl min-h-[400px] h-full">
      <div>
        <h1 className="text-2xl font-bold text-primary">Estimated Delivery</h1>
        <p className="text-lg font-bold text-foreground">Friday, 30/1/2026</p>
      </div>
      <div className="grid grid-cols-[1fr_auto_auto] gap-x-10 gap-y-4 items-center">
        <p className="text-base font-medium text-muted-foreground">
          Lenovo V15 G4 AMN 15.6 FHD (Ryzen 3-)
        </p>
        <p className="text-base font-medium text-muted-foreground">1x</p>
        <p className="text-base font-medium text-muted-foreground">€415.73</p>

        <p className="text-base font-medium text-muted-foreground">
          Lenovo V15 G4 AMN 15.6 FHD (Ryzen 3-)
        </p>
        <p className="text-base font-medium text-muted-foreground">1x</p>
        <p className="text-base font-medium text-muted-foreground">€415.73</p>

        <p className="text-base font-medium text-muted-foreground">
          Lenovo V15 G4 AMN 15.6 FHD (Ryzen 3-)
        </p>
        <p className="text-base font-medium text-muted-foreground">1x</p>
        <p className="text-base font-medium text-muted-foreground">€415.73</p>
      </div>
      <Separator />
      <div className="grid grid-cols-2 grid-rows-3 gap-y-4">
        <div className="text-start text-muted-foreground">Subtotal</div>
        <div className="text-end font-medium">1247.19€</div>

        <div className="text-start text-muted-foreground">Shipping</div>
        <div className="text-end font-medium">Free</div>

        <div className="text-start text-lg font-bold">Total</div>
        <div className="text-end text-lg font-bold">1247.19€</div>
      </div>
      <Button className="w-full rounded-full">
        Confirm and pay
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}
