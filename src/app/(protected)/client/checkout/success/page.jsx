import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function CheckoutSuccessPage({ searchParams }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30">
        <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Payment Successful!
        </h1>
        <p className="text-muted-foreground max-w-md">
          Thank you for your order. We&apos;ve received your payment and will
          begin processing your order shortly.
        </p>
      </div>

      <div className="flex gap-4 mt-4">
        <Button asChild>
          <Link href="/client/catalog">Continue Shopping</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/client/account/orders">View Orders</Link>
        </Button>
      </div>
    </div>
  );
}
