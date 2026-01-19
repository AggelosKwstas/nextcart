import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { MapPin, Home, Hash } from "lucide-react";

export default function AddressDetails() {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="postalCode" className="text-sm font-medium">
          Postal Code
        </Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="postalCode"
            type="text"
            placeholder="12345"
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="street" className="text-sm font-medium">
            Street
          </Label>
          <div className="relative">
            <Home className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="street"
              type="text"
              placeholder="Street name"
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="streetNumber" className="text-sm font-medium">
            Number
          </Label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="streetNumber"
              type="text"
              placeholder="123"
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <Button className="w-full">Save Address</Button>
    </div>
  );
}
