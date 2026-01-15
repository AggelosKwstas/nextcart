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

// ==================== DATA ====================

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";
const cloudinaryImage = `https://res.cloudinary.com/${cloudName}/image/upload/v1/products/x6ktetrg3pplatktlzyj.png`;

const genders = ["Men", "Women", "Unisex"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

// Price ranges by category
const priceRanges = {
  "T-Shirts": { min: 19.99, max: 49.99 },
  Hoodies: { min: 49.99, max: 89.99 },
  Jeans: { min: 59.99, max: 129.99 },
  Jackets: { min: 89.99, max: 249.99 },
  Sneakers: { min: 79.99, max: 199.99 },
  Shorts: { min: 24.99, max: 59.99 },
  Sweaters: { min: 49.99, max: 99.99 },
  "Polo Shirts": { min: 34.99, max: 79.99 },
  Joggers: { min: 39.99, max: 79.99 },
  Shirts: { min: 39.99, max: 89.99 },
  Boots: { min: 99.99, max: 249.99 },
  Sandals: { min: 29.99, max: 79.99 },
  Loafers: { min: 69.99, max: 149.99 },
  Hats: { min: 19.99, max: 49.99 },
  Bags: { min: 49.99, max: 199.99 },
  Belts: { min: 29.99, max: 89.99 },
  Watches: { min: 99.99, max: 299.99 },
};

const productTemplates = [
  { title: "Essential Cotton T-Shirt", category: "T-Shirts" },
  { title: "Classic Crew Neck Tee", category: "T-Shirts" },
  { title: "Graphic Print Tee", category: "T-Shirts" },
  { title: "Slim Fit V-Neck", category: "T-Shirts" },
  { title: "Premium Hoodie", category: "Hoodies" },
  { title: "Zip-Up Fleece Hoodie", category: "Hoodies" },
  { title: "Pullover Sweatshirt", category: "Hoodies" },
  { title: "Oversized Hoodie", category: "Hoodies" },
  { title: "Slim Straight Jeans", category: "Jeans" },
  { title: "Classic Bootcut Jeans", category: "Jeans" },
  { title: "High-Rise Skinny Jeans", category: "Jeans" },
  { title: "Relaxed Fit Denim", category: "Jeans" },
  { title: "Distressed Jeans", category: "Jeans" },
  { title: "Bomber Jacket", category: "Jackets" },
  { title: "Denim Trucker Jacket", category: "Jackets" },
  { title: "Leather Biker Jacket", category: "Jackets" },
  { title: "Windbreaker Jacket", category: "Jackets" },
  { title: "Puffer Jacket", category: "Jackets" },
  { title: "Running Sneakers", category: "Sneakers" },
  { title: "Classic Canvas Sneakers", category: "Sneakers" },
  { title: "High-Top Basketball Shoes", category: "Sneakers" },
  { title: "Retro Runner", category: "Sneakers" },
  { title: "Slip-On Sneakers", category: "Sneakers" },
  { title: "Chino Shorts", category: "Shorts" },
  { title: "Athletic Training Shorts", category: "Shorts" },
  { title: "Denim Shorts", category: "Shorts" },
  { title: "Swim Shorts", category: "Shorts" },
  { title: "Cable Knit Sweater", category: "Sweaters" },
  { title: "Merino Wool Pullover", category: "Sweaters" },
  { title: "Cardigan Sweater", category: "Sweaters" },
  { title: "Classic Polo Shirt", category: "Polo Shirts" },
  { title: "Performance Polo", category: "Polo Shirts" },
  { title: "Slim Fit Polo", category: "Polo Shirts" },
  { title: "Slim Fit Joggers", category: "Joggers" },
  { title: "Tech Fleece Pants", category: "Joggers" },
  { title: "Cargo Joggers", category: "Joggers" },
  { title: "Oxford Button-Down", category: "Shirts" },
  { title: "Linen Casual Shirt", category: "Shirts" },
  { title: "Flannel Shirt", category: "Shirts" },
  { title: "Chelsea Boots", category: "Boots" },
  { title: "Combat Boots", category: "Boots" },
  { title: "Leather Sandals", category: "Sandals" },
  { title: "Sport Sandals", category: "Sandals" },
  { title: "Classic Loafers", category: "Loafers" },
  { title: "Suede Loafers", category: "Loafers" },
  { title: "Baseball Cap", category: "Hats" },
  { title: "Beanie Hat", category: "Hats" },
  { title: "Bucket Hat", category: "Hats" },
  { title: "Crossbody Bag", category: "Bags" },
  { title: "Backpack", category: "Bags" },
  { title: "Tote Bag", category: "Bags" },
  { title: "Leather Belt", category: "Belts" },
  { title: "Canvas Belt", category: "Belts" },
  { title: "Sport Watch", category: "Watches" },
  { title: "Classic Watch", category: "Watches" },
];

// ==================== HELPERS ====================

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomStock() {
  if (Math.random() < 0.15) return 0; // 15% out of stock
  if (Math.random() < 0.1) return Math.floor(Math.random() * 5) + 1; // 10% low stock
  return Math.floor(Math.random() * 90) + 10;
}

function getRandomPrice(category) {
  const range = priceRanges[category] || { min: 29.99, max: 79.99 };
  const price = Math.random() * (range.max - range.min) + range.min;
  return Math.floor(price) + 0.99;
}

function getRandomSizes() {
  const numSizes = Math.floor(Math.random() * 5) + 2;
  const shuffled = [...sizes].sort(() => Math.random() - 0.5);
  return shuffled
    .slice(0, numSizes)
    .sort((a, b) => sizes.indexOf(a) - sizes.indexOf(b));
}

function generateSlug(title, brandName, index) {
  const base = `${brandName}-${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${base}-${index}`;
}

function generateSKU(brand, category, size, index) {
  const brandCode = brand
    .substring(0, 3)
    .toUpperCase()
    .replace(/[^A-Z]/g, "X");
  const categoryCode = category.substring(0, 3).toUpperCase();
  const uniqueNum = String(index).padStart(4, "0");
  return `${brandCode}-${categoryCode}-${size}-${uniqueNum}`;
}

// ==================== SEED FUNCTION ====================

async function seedProducts() {
  console.log("🌱 Starting product seeding...");
  console.log("📡 Connection string:", connectionString ? "Found" : "Missing");

  // Get existing brands and categories
  const brands = await prisma.brand.findMany();
  const categories = await prisma.category.findMany({
    where: { parentId: { not: null } }, // Only leaf categories (children)
  });

  if (brands.length === 0) {
    console.log("❌ No brands found. Run seed.js first.");
    return;
  }

  if (categories.length === 0) {
    console.log("❌ No categories found. Run seed.js first.");
    return;
  }

  console.log(`📦 Found ${brands.length} brands`);
  console.log(`📁 Found ${categories.length} categories`);

  // Create category lookup by name
  const categoryMap = {};
  categories.forEach((cat) => {
    categoryMap[cat.name] = cat;
  });

  // Delete existing products first
  console.log("\n🗑️  Clearing existing products...");
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  console.log("✅ Cleared existing products");

  // Create 100 products
  console.log("\n👕 Creating 100 products...");
  const products = [];
  const TARGET_COUNT = 100;

  for (let i = 0; i < TARGET_COUNT; i++) {
    const template = productTemplates[i % productTemplates.length];
    const brand = getRandomElement(brands);
    const category = categoryMap[template.category];
    const gender = getRandomElement(genders);
    const productSizes = getRandomSizes();

    if (!category) {
      console.log(`  ⚠️ Skipping: Category "${template.category}" not found`);
      continue;
    }

    const slug = generateSlug(template.title, brand.name, i);

    try {
      const product = await prisma.product.create({
        data: {
          title: `${brand.name} ${template.title}`,
          slug,
          description: `Premium quality ${template.title.toLowerCase()} from ${
            brand.name
          }. Designed for comfort and style.`,
          brandId: brand.id,
          categoryId: category.id,
          gender,
          price: getRandomPrice(template.category),
          images: [cloudinaryImage],
          isArchived: Math.random() < 0.05, // 5% archived
          variants: {
            create: productSizes.map((size, sizeIdx) => ({
              sku: generateSKU(
                brand.name,
                template.category,
                size,
                i * 10 + sizeIdx
              ),
              size,
              stock: getRandomStock(),
            })),
          },
        },
        include: {
          variants: true,
          brand: true,
          category: true,
        },
      });

      products.push(product);

      if ((i + 1) % 10 === 0) {
        console.log(`  ✅ Created ${i + 1}/${TARGET_COUNT} products...`);
      }
    } catch (error) {
      console.log(`  ❌ Failed to create product ${i}: ${error.message}`);
    }
  }

  // ==================== SUMMARY ====================
  console.log("\n" + "=".repeat(50));
  console.log("🎉 Product seeding complete!");
  console.log(`   👕 Products created: ${products.length}`);

  // Count variants
  const variantCount = await prisma.productVariant.count();
  console.log(`   📏 Total variants: ${variantCount}`);

  // Show sample products
  console.log("\n📋 Sample products:");
  products.slice(0, 5).forEach((p) => {
    console.log(`   • ${p.title} - $${p.price} (${p.variants.length} sizes)`);
  });

  console.log("=".repeat(50));
}

seedProducts()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
