import { prisma } from "../../src/lib/prisma";

export async function clearCart(name) {
  try {
    const user = await prisma.user.findFirst({
      where: { name },
      select: { id: true },
    });

    if (!user) return { success: false, error: "User not found" };

    await prisma.cart.deleteMany({
      where: { userId: user.id },
    });
    return { success: true, userId: user.id };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
