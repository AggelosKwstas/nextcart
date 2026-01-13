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
 * Converts a category name to a URL-friendly slug
 * @param {string} name - The category name (e.g., "T-Shirts", "Polo Shirts")
 * @returns {string} - The slug (e.g., "t-shirts", "polo-shirts")
 */
function generateSlug(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single
    .replace(/^-|-$/g, ""); // Remove leading/trailing hyphens
}

async function seedCategorySlugs() {
  console.log("🌱 Seeding category slugs...\n");

  // Fetch all categories
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  console.log(`📁 Found ${categories.length} categories to process:\n`);

  let updatedCount = 0;
  let skippedCount = 0;

  for (const category of categories) {
    // Skip if already has a slug
    if (category.slug) {
      console.log(
        `  ⏭️  ${category.name} → already has slug: "${category.slug}"`
      );
      skippedCount++;
      continue;
    }

    const slug = generateSlug(category.name);

    try {
      await prisma.category.update({
        where: { id: category.id },
        data: { slug },
      });
      console.log(`  ✅ ${category.name} → "${slug}"`);
      updatedCount++;
    } catch (error) {
      // Handle unique constraint violation (duplicate slug)
      if (error.code === "P2002") {
        // Append a unique suffix
        const uniqueSlug = `${slug}-${category.id.slice(0, 8)}`;
        await prisma.category.update({
          where: { id: category.id },
          data: { slug: uniqueSlug },
        });
        console.log(
          `  ⚠️  ${category.name} → "${uniqueSlug}" (duplicate resolved)`
        );
        updatedCount++;
      } else {
        console.error(`  ❌ Failed to update ${category.name}:`, error.message);
      }
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log("🎉 Category slug seeding complete!");
  console.log(`   ✅ Updated: ${updatedCount}`);
  console.log(`   ⏭️  Skipped: ${skippedCount}`);
  console.log("=".repeat(50));
}

seedCategorySlugs()
  .catch((e) => {
    console.error("❌ Seeding category slugs failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
