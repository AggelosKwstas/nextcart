"use server";

import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { getCartItems, getUserAddress } from "./queries";

export async function createCheckoutSession(userId, email) {
  const [{ cartId, cartItems }, address] = await Promise.all([
    getCartItems(userId),
    getUserAddress(userId),
  ]);

  const subtotal = cartItems.reduce((acc, item) => {
    return acc + item.variant.product.price * 100 * item.quantity;
  }, 0);

  const shippingFee = subtotal > 10000 ? 0 : 500;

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
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: {
            amount: shippingFee,
            currency: "eur",
          },
          display_name: shippingFee > 0 ? "Standard Shipping" : "Free Shipping",
        },
      },
    ],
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

export const createOrder = async ({
  eventId,
  userId,
  cartId,
  addressId,
  stripeSessionId,
  amountTotal,
}) => {
  let cartItems = [];
  const result = await prisma.$transaction(async (tx) => {
    const alreadyProcessed = await tx.stripeEvent.findUnique({
      where: { id: eventId },
    });
    if (alreadyProcessed) {
      console.log(`[Transaction] Event ${eventId} already processed`);
      return null;
    }

    const existingOrder = await tx.order.findUnique({
      where: { stripeSessionId },
    });
    if (existingOrder) {
      console.log(`[Transaction] Order for session ${stripeSessionId} exists`);
      await tx.stripeEvent.create({ data: { id: eventId } });
      return existingOrder;
    }

    await tx.stripeEvent.create({ data: { id: eventId } });

    cartItems = await tx.cartItem.findMany({
      where: { cartId },
      include: {
        variant: {
          include: {
            product: {
              include: {
                brand: true,
              },
            },
          },
        },
      },
    });

    const order = await tx.order.create({
      data: {
        userId,
        stripeSessionId,
        addressId,
        total: amountTotal / 100,
        status: "PAID",
        items: {
          create: cartItems.map((item) => ({
            productTitle: item.variant.product.title,
            productSlug: item.variant.product.slug,
            brandName: item.variant.product.brand?.name || "",
            variantSku: item.variant.sku,
            size: item.variant.size,
            unitPrice: item.variant.product.price,
            quantity: item.quantity,
            total: item.variant.product.price * item.quantity,
          })),
        },
      },
    });

    await tx.cartItem.deleteMany({
      where: { cartId },
    });

    await Promise.all(
      cartItems.map((item) =>
        tx.productVariant.update({
          where: { id: item.variantId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        }),
      ),
    );

    console.log(`[Transaction] Created order ${order.id}`);
    return order;
  });

  if (result) {
    revalidateTag("products", { expire: 0 });
    revalidateTag("client-products", { expire: 0 });
    revalidateTag(`cart-items-${userId}`, { expire: 0 });
    revalidateTag("orders", { expire: 0 });
  }

  return result;
};
