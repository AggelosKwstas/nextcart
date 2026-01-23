import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import OrderStatus from "@/features/client/orders/components/order-status";
import OrderConfirmation from "@/features/client/orders/components/order-confirmation";

export default async function SuccessPage({ searchParams }) {
  const params = await searchParams;
  const sessionId = params.session_id;

  if (!sessionId) {
    redirect("/client/checkout/cancel");
  }

  const order = await prisma.order.findUnique({
    where: { stripeSessionId: sessionId },
    include: { items: true },
  });

  if (order) {
    return <OrderConfirmation />;
  }

  return <OrderStatus sessionId={sessionId} />;
}
