"use client";

import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { createCheckoutSession } from "../api/actions";
import { useTransition } from "react";
import { Spinner } from "@/components/ui/spinner";

export default function CheckoutButton({ userId, email }) {
  const [isPending, startTransition] = useTransition();

  const handleCheckout = () => {
    startTransition(() => {
      createCheckoutSession(userId, email);
    });
  };

  return (
    <Button
      className="w-full rounded-full"
      onClick={handleCheckout}
      disabled={isPending}
      data-testid="payment-button"
    >
      {isPending ? (
        <Spinner />
      ) : (
        <>
          Confirm and pay
          <ChevronRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}
