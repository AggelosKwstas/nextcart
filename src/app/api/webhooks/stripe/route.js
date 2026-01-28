import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import {
  checkEventProcessed,
  checkOrderExists,
  getUserCart,
} from "@/features/client/orders/api/queries";
import { createOrder } from "@/features/client/orders/api/actions";
import { createNotification } from "@/actions";
import { newOrderPusherNotification } from "@/actions";

async function handleCheckoutCompleted(event) {
  const session = event.data.object;
  const eventId = event.id;

  if (session.payment_status !== "paid") {
    console.log(
      `[Stripe Webhook] Session ${session.id} not paid yet, skipping`,
    );
    return NextResponse.json({ received: true });
  }

  const { userId, cartId, addressId } = session.metadata || {};
  if (!userId || !cartId) {
    console.error("[Stripe Webhook] Missing required metadata:", {
      userId,
      cartId,
    });
    return NextResponse.json({ received: true });
  }

  const isEventProcessed = await checkEventProcessed(eventId);
  if (isEventProcessed) {
    console.log(
      `[Stripe Webhook] Event ${eventId} already processed, skipping`,
    );
    return NextResponse.json({ received: true });
  }

  const orderAlreadyExists = await checkOrderExists(session.id);
  if (orderAlreadyExists) {
    console.log(
      `[Stripe Webhook] Order for session ${session.id} already exists`,
    );
    return NextResponse.json({ received: true });
  }

  const cart = await getUserCart(userId);
  if (!cart || cart.id !== cartId) {
    console.error("[Stripe Webhook] Cart validation failed:", {
      userId,
      expectedCartId: cartId,
      actualCartId: cart?.id,
    });
    return NextResponse.json({ received: true });
  }

  const total =
    session.amount_total > 100
      ? session.amount_total
      : session.amount_total + 5;

  try {
    const newOrder = await createOrder({
      eventId,
      userId,
      cartId,
      addressId,
      stripeSessionId: session.id,
      amountTotal: total,
    });

    const notification = await createNotification({
      userId,
      title: "Order Confirmation",
      message: `A new order has been placed successfully. Order ID: ${newOrder.id}`,
      type: "SUCCESS",
      audience: "admin",
    });

    await newOrderPusherNotification(newOrder.id, notification.notification);

    console.log(
      `[Stripe Webhook] Successfully processed checkout for user ${userId}`,
    );
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Stripe Webhook] Error processing checkout:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    console.error(
      "[Stripe Webhook] Signature verification failed:",
      err.message,
    );
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        return await handleCheckoutCompleted(event);
      default:
        console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
        return NextResponse.json({ received: true });
    }
  } catch (err) {
    console.error(`[Stripe Webhook] Error processing ${event.type}:`, err);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}
