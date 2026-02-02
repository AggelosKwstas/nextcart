import { prisma } from "../../src/lib/prisma";

export async function clearCart(name) {
  try {
    const res = await fetch("http://localhost:3000/api/test/clear-cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    if (!res.ok) {
      const data = await res.json();
      return { success: false, error: data.error };
    }

    const data = await res.json();
    return { success: true, userId: data.userId };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getUserAddress(name) {
  const user = await prisma.user.findFirst({
    where: { name },
    select: { id: true },
  });

  if (!user) return null;

  const address = await prisma.address.findFirst({
    where: { userId: user.id },
  });

  return address;
}
