import { Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getUserAddress } from "@/features/client/orders/api/queries";
import { getCurrentUser } from "@/lib/auth-utils";

export default async function OrderAddress() {
  const user = await getCurrentUser();
  const address = await getUserAddress(user?.id);

  return (
    <div className="flex flex-col justify-between min-h-[400px] h-full">
      <div>
        <div className="flex items-center gap-2 text-foreground">
          <Package className="size-6 text-primary" />
          <h1 className="text-2xl font-bold text-primary">Selected Address</h1>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-lg font-bold text-foreground">{user?.name}</p>

          <div className="flex items-baseline gap-2 text-foreground">
            <p className="text-lg font-semibold" data-testid="address-street">
              {address?.street},
            </p>
            <p
              className="text-lg font-semibold"
              data-testid="address-street-number"
            >
              {address?.streetNumber}
            </p>
          </div>

          <p
            className="text-base font-medium text-muted-foreground"
            data-testid="address-postal-code"
          >
            {address?.postalCode}
          </p>
        </div>
      </div>
      <div className="border-t space-y-4 pt-6">
        <p className="text-sm text-muted-foreground">
          If you wish to change your delivery location or details, please use
          the options below.
        </p>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex-1">
            <Link href="/client/account/profile">Change Address</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
