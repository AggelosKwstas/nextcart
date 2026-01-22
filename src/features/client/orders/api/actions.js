"use server";

import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";
import { getCartItems, getUserAddress } from "./queries";

export async function createCheckoutSession(userId, email) {
  const [{ cartId, cartItems }, address] = await Promise.all([
    getCartItems(userId),
    getUserAddress(userId),
  ]);

  const line_items = cartItems.map((item) => ({
    price_data: {
      currency: "eur",
      product_data: {
        name: item.variant.product.title,
        images: [item.variant.product.images[0]],
      },
      unit_amount: Math.round(item.variant.product.price * 100),
    },
    quantity: item.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items,
    customer_email: email,
    metadata: {
      userId: userId,
      cartId: cartId,
      addressId: address?.id,
    },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/client/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/client/checkout/cancel`,
  });

  redirect(session.url);
}
