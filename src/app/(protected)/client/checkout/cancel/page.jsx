import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";
import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30">
        <XCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Payment Cancelled
        </h1>
        <p className="text-muted-foreground max-w-md">
          Your payment was cancelled. No charges were made. You can try again or
          continue browsing.
        </p>
      </div>

      <div className="flex gap-4 mt-4">
        <Button asChild>
          <Link href="/client/checkout">Try Again</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/client/catalog">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}
