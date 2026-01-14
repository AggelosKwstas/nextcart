import { PrismaClient } from "../src/generated/prisma/index.js";
import { PrismaNeon } from "@prisma/adapter-neon";
import { readFileSync } from "fs";

// Load .env.local manually (matching how the app does it)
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

// Match exactly how src/lib/prisma.js initializes the client
const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

/**
 * Converts a product title to a URL-friendly slug
 * @param {string} title - The product title (e.g., "Nike Air Max 90")
 * @returns {string} - The slug (e.g., "nike-air-max-90")
 */
function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single
    .replace(/^-|-$/g, ""); // Remove leading/trailing hyphens
}

async function seedProductSlugs() {
  console.log("🌱 Seeding product slugs...\n");

  // Fetch all products
  const products = await prisma.product.findMany({
    orderBy: { title: "asc" },
  });

  console.log(`📦 Found ${products.length} products to process:\n`);

  let updatedCount = 0;
  let skippedCount = 0;

  for (const product of products) {
    // Skip if already has a slug
    if (product.slug) {
      console.log(
        `  ⏭️  ${product.title} → already has slug: "${product.slug}"`
      );
      skippedCount++;
      continue;
    }

    const slug = generateSlug(product.title);

    try {
      await prisma.product.update({
        where: { id: product.id },
        data: { slug },
      });
      console.log(`  ✅ ${product.title} → "${slug}"`);
      updatedCount++;
    } catch (error) {
      // Handle unique constraint violation (duplicate slug)
      if (error.code === "P2002") {
        // Append a unique suffix
        const uniqueSlug = `${slug}-${product.id.slice(0, 8)}`;
        await prisma.product.update({
          where: { id: product.id },
          data: { slug: uniqueSlug },
        });
        console.log(
          `  ⚠️  ${product.title} → "${uniqueSlug}" (duplicate resolved)`
        );
        updatedCount++;
      } else {
        console.error(`  ❌ Failed to update ${product.title}:`, error.message);
      }
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log("🎉 Product slug seeding complete!");
  console.log(`   ✅ Updated: ${updatedCount}`);
  console.log(`   ⏭️  Skipped: ${skippedCount}`);
  console.log("=".repeat(50));
}

seedProductSlugs()
  .catch((e) => {
    console.error("❌ Seeding product slugs failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
