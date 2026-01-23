"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, CheckCircle, XCircle } from "lucide-react";

export default function OrderStatus({ sessionId }) {
  const router = useRouter();
  const [status, setStatus] = useState("processing");

  useEffect(() => {
    const eventSource = new EventSource(
      `/api/checkout/stream?session=${sessionId}`,
    );

    eventSource.addEventListener("order_success", () => {
      setStatus("success");
      eventSource.close();
      router.refresh();
    });

    eventSource.addEventListener("order_timeout", () => {
      setStatus("timeout");
      eventSource.close();
    });

    eventSource.onerror = () => {
      eventSource.close();
      setStatus("failed");
    };

    return () => {
      eventSource.close();
    };
  }, [sessionId, router]);

  if (status === "processing") {
    return (
      <div className="flex flex-col items-center gap-4 p-8">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <h1 className="text-2xl font-bold">Processing your order...</h1>
        <p className="text-muted-foreground">
          This usually takes just a few seconds.
        </p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 p-8">
        <CheckCircle className="h-12 w-12 text-green-500" />
        <h1 className="text-2xl font-bold">Order Complete!</h1>
        <p>Loading your order details...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <XCircle className="h-12 w-12 text-red-500" />
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground">
        Your payment was successful, but we couldnt process your order.
      </p>
      <p>Please contact support with reference: {sessionId}</p>
    </div>
  );
}
