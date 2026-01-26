import { PrismaClient } from "../src/generated/prisma/index.js";
import { PrismaNeon } from "@prisma/adapter-neon";
import { readFileSync } from "fs";

// Load .env.local manually
const envContent = readFileSync(".env.local", "utf-8");
envContent.split("\n").forEach((line) => {
  const [key, ...valueParts] = line.split("=");
  if (key && valueParts.length) {
    let value = valueParts.join("=").trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key.trim()] = value;
  }
});

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

// ==================== HELPERS ====================

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomDate(start, end) {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime()),
  );
}

const ORDER_STATUSES = [
  "PENDING",
  "PAID",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELED",
];

// ==================== SEED FUNCTION ====================

async function seedOrders() {
  console.log("🌱 Starting order seeding...");
  console.log("📡 Connection string:", connectionString ? "Found" : "Missing");

  // 1. Get existing Users (with addresses)
  const users = await prisma.user.findMany({
    include: { address: true },
  });

  if (users.length === 0) {
    console.log("❌ No users found. Please create a user first.");
    return;
  }

  // Filter users who have addresses (or we could create addresses for them, but let's stick to existing valid ones first)
  // Actually, if we don't have any users with addresses, we might need to create dummy addresses.
  // For now, let's assume if a user is found, we can use them. If they don't have an address, we'll create one.

  // 2. Get existing Products
  const products = await prisma.product.findMany({
    include: {
      brand: true,
      variants: true,
    },
  });

  if (products.length === 0) {
    console.log("❌ No products found. Run seedProducts.js first.");
    return;
  }

  // 3. Check current order count
  const currentCount = await prisma.order.count();
  console.log(`📊 Current order count: ${currentCount}`);

  const targetCount = 30;
  const countToCreate = Math.max(0, targetCount - currentCount);

  if (countToCreate === 0) {
    console.log("✅ Already have 30 or more orders. Skipping generation.");
    return;
  }

  console.log(`📦 Creating ${countToCreate} new orders...`);

  const createdOrders = [];

  for (let i = 0; i < countToCreate; i++) {
    const user = getRandomElement(users);
    let addressId = user.address?.id;

    // If user has no address, create a dummy one for this order (and link to user if possible, or just create it)
    // Schema: Address has userId @unique. So users can only have one address.
    // If user already has address, use it. If not, create it.
    if (!addressId) {
      // Create a dummy address for the user
      const newAddress = await prisma.address.create({
        data: {
          userId: user.id,
          street: "123 Random St",
          streetNumber: `${getRandomInt(1, 100)}`,
          postalCode: `${getRandomInt(10000, 99999)}`,
        },
      });
      addressId = newAddress.id;
      // Update local user object to avoid trying to create it again if we pick same user
      user.address = newAddress;
    }

    // Pick random products for the order
    const numItems = getRandomInt(1, 5);
    const orderItemsData = [];
    let orderTotal = 0;

    for (let j = 0; j < numItems; j++) {
      const product = getRandomElement(products);
      if (!product.variants || product.variants.length === 0) continue;

      const variant = getRandomElement(product.variants);
      const quantity = getRandomInt(1, 3);
      const unitPrice = product.price;
      const lineTotal = unitPrice * quantity;

      orderItemsData.push({
        productTitle: product.title,
        productSlug: product.slug,
        brandName: product.brand.name,
        variantSku: variant.sku,
        size: variant.size,
        unitPrice: unitPrice,
        quantity: quantity,
        total: lineTotal,
      });

      orderTotal += lineTotal;
    }

    if (orderItemsData.length === 0) continue;

    const status = getRandomElement(ORDER_STATUSES);
    // Random date within last 30 days
    const createdAt = getRandomDate(
      new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      new Date(),
    );

    try {
      const order = await prisma.order.create({
        data: {
          userId: user.id,
          addressId: addressId,
          status: status,
          total: orderTotal,
          createdAt: createdAt,
          // stripeSessionId: `sess_${Math.random().toString(36).substring(7)}`, // Optional
          items: {
            create: orderItemsData,
          },
        },
      });
      createdOrders.push(order);
      console.log(
        `  ✅ Created Order #${order.id.slice(0, 8)} | User: ${user.name || user.email} | Total: $${orderTotal.toFixed(2)} | Status: ${status}`,
      );
    } catch (e) {
      console.error(`  ❌ Failed to create order: ${e.message}`);
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log("🎉 Orders seeding complete!");
  console.log(`   📦 Created: ${createdOrders.length}`);
  console.log(`   📊 Total Orders: ${await prisma.order.count()}`);
  console.log("=".repeat(50));
}

seedOrders()
  .catch((e) => {
    console.error("❌ Seed orders failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
