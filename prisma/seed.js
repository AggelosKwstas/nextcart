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

// ==================== DATA ====================

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";
const cloudinaryLogo = `https://res.cloudinary.com/${cloudName}/image/upload/v1/products/x6ktetrg3pplatktlzyj.png`;

const brandsData = [
  {
    name: "Nike",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-01-15T10:00:00Z"),
  },
  {
    name: "Adidas",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-03-22T14:30:00Z"),
  },
  {
    name: "Puma",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-05-10T09:15:00Z"),
  },
  {
    name: "Zara",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-07-05T16:45:00Z"),
  },
  {
    name: "H&M",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-08-18T11:20:00Z"),
  },
  {
    name: "Uniqlo",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-10-12T08:50:00Z"),
  },
  {
    name: "Levi's",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-11-25T13:10:00Z"),
  },
  {
    name: "Gap",
    logo: cloudinaryLogo,
    createdAt: new Date("2023-12-05T15:35:00Z"),
  },
  {
    name: "Tommy Hilfiger",
    logo: cloudinaryLogo,
    createdAt: new Date("2024-01-02T12:00:00Z"),
  },
  {
    name: "Ralph Lauren",
    logo: cloudinaryLogo,
    createdAt: new Date("2024-01-08T17:40:00Z"),
  },
];

// Hierarchical categories: parent categories with their children
const categoriesData = [
  {
    name: "Clothing",
    children: [
      { name: "T-Shirts" },
      { name: "Hoodies" },
      { name: "Sweaters" },
      { name: "Polo Shirts" },
      { name: "Shirts" },
      { name: "Jeans" },
      { name: "Shorts" },
      { name: "Joggers" },
      { name: "Jackets" },
    ],
  },
  {
    name: "Footwear",
    children: [
      { name: "Sneakers" },
      { name: "Boots" },
      { name: "Sandals" },
      { name: "Loafers" },
    ],
  },
  {
    name: "Accessories",
    children: [
      { name: "Hats" },
      { name: "Bags" },
      { name: "Belts" },
      { name: "Watches" },
    ],
  },
];

const genders = ["Men", "Women", "Unisex"];
const colors = [
  "Black",
  "White",
  "Navy",
  "Gray",
  "Red",
  "Blue",
  "Green",
  "Beige",
  "Brown",
  "Olive",
];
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
  {
    title: "Essential Cotton T-Shirt",
    category: "T-Shirts",
    description: "Soft, breathable cotton t-shirt perfect for everyday wear.",
  },
  {
    title: "Classic Crew Neck Tee",
    category: "T-Shirts",
    description: "Timeless crew neck design with premium fabric.",
  },
  {
    title: "Graphic Print Tee",
    category: "T-Shirts",
    description: "Bold graphic design that makes a statement.",
  },
  {
    title: "Slim Fit V-Neck",
    category: "T-Shirts",
    description: "Modern slim fit with elegant v-neck cut.",
  },
  {
    title: "Premium Hoodie",
    category: "Hoodies",
    description: "Warm fleece-lined hoodie with kangaroo pocket.",
  },
  {
    title: "Zip-Up Fleece Hoodie",
    category: "Hoodies",
    description: "Full zip design with soft fleece interior.",
  },
  {
    title: "Pullover Sweatshirt",
    category: "Hoodies",
    description: "Classic pullover style for casual comfort.",
  },
  {
    title: "Slim Straight Jeans",
    category: "Jeans",
    description: "Modern slim straight fit with stretch denim.",
  },
  {
    title: "Classic Bootcut Jeans",
    category: "Jeans",
    description: "Timeless bootcut silhouette in premium denim.",
  },
  {
    title: "High-Rise Skinny Jeans",
    category: "Jeans",
    description: "Flattering high-rise with skinny leg.",
  },
  {
    title: "Relaxed Fit Denim",
    category: "Jeans",
    description: "Comfortable relaxed fit for all-day wear.",
  },
  {
    title: "Bomber Jacket",
    category: "Jackets",
    description: "Classic bomber style with ribbed cuffs and hem.",
  },
  {
    title: "Denim Trucker Jacket",
    category: "Jackets",
    description: "Iconic trucker jacket in premium denim.",
  },
  {
    title: "Leather Biker Jacket",
    category: "Jackets",
    description: "Genuine leather jacket with asymmetric zip.",
  },
  {
    title: "Windbreaker Jacket",
    category: "Jackets",
    description: "Lightweight weather-resistant windbreaker.",
  },
  {
    title: "Running Sneakers",
    category: "Sneakers",
    description: "Lightweight performance sneakers for running.",
  },
  {
    title: "Classic Canvas Sneakers",
    category: "Sneakers",
    description: "Timeless canvas design for everyday style.",
  },
  {
    title: "High-Top Basketball Shoes",
    category: "Sneakers",
    description: "Supportive high-top design for the court.",
  },
  {
    title: "Retro Runner",
    category: "Sneakers",
    description: "Vintage-inspired runner with modern comfort.",
  },
  {
    title: "Chino Shorts",
    category: "Shorts",
    description: "Classic chino shorts for warm weather.",
  },
  {
    title: "Athletic Training Shorts",
    category: "Shorts",
    description: "Breathable shorts for workouts and sports.",
  },
  {
    title: "Denim Shorts",
    category: "Shorts",
    description: "Cut-off style denim shorts for summer.",
  },
  {
    title: "Cable Knit Sweater",
    category: "Sweaters",
    description: "Cozy cable knit pattern in soft wool blend.",
  },
  {
    title: "Merino Wool Pullover",
    category: "Sweaters",
    description: "Luxurious merino wool for extra warmth.",
  },
  {
    title: "Classic Polo Shirt",
    category: "Polo Shirts",
    description: "Timeless polo with embroidered logo.",
  },
  {
    title: "Performance Polo",
    category: "Polo Shirts",
    description: "Moisture-wicking polo for active days.",
  },
  {
    title: "Slim Fit Joggers",
    category: "Joggers",
    description: "Tapered joggers with elastic waistband.",
  },
  {
    title: "Tech Fleece Pants",
    category: "Joggers",
    description: "Technical fleece for warmth and mobility.",
  },
  {
    title: "Oxford Button-Down",
    category: "Shirts",
    description: "Classic oxford cloth button-down shirt.",
  },
  {
    title: "Linen Casual Shirt",
    category: "Shirts",
    description: "Breathable linen for warm weather style.",
  },
];

// ==================== HELPERS ====================

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomStock() {
  if (Math.random() < 0.2) return 0;
  if (Math.random() < 0.15) return Math.floor(Math.random() * 9) + 1;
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

function getPlaceholderImages(brand, category) {
  return [
    `https://placehold.co/600x800/1a1a1a/ffffff?text=${encodeURIComponent(
      brand
    )}`,
    `https://placehold.co/600x800/2a2a2a/ffffff?text=${encodeURIComponent(
      category
    )}`,
  ];
}

function generateSKU(brand, category, color, size, index) {
  const brandCode = brand
    .substring(0, 3)
    .toUpperCase()
    .replace(/[^A-Z]/g, "X");
  const categoryCode = category.substring(0, 3).toUpperCase();
  const colorCode = color.substring(0, 3).toUpperCase();
  const uniqueNum = String(index).padStart(3, "0");
  return `${brandCode}-${categoryCode}-${colorCode}-${size}-${uniqueNum}`;
}

// ==================== SEED FUNCTION ====================

async function seed() {
  console.log("🌱 Starting seed...");
  console.log("📡 Connection string:", connectionString ? "Found" : "Missing");

  // Clear existing data (in correct order due to foreign keys)
  console.log("🗑️  Clearing existing data...");
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();
  console.log("✅ Cleared existing data");

  // ==================== SEED BRANDS ====================
  console.log("\n📦 Creating brands...");
  const createdBrands = {};

  for (const brandData of brandsData) {
    const brand = await prisma.brand.create({
      data: brandData,
    });
    createdBrands[brand.name] = brand;
    console.log(`  ✓ Brand: ${brand.name}`);
  }

  // ==================== SEED CATEGORIES ====================
  console.log("\n📁 Creating categories...");
  const createdCategories = {};

  for (const parentData of categoriesData) {
    // Create parent category
    const parentCategory = await prisma.category.create({
      data: {
        name: parentData.name,
        parentId: null,
      },
    });
    createdCategories[parentCategory.name] = parentCategory;
    console.log(`  ✓ Parent: ${parentCategory.name}`);

    // Create child categories
    for (const childData of parentData.children) {
      const childCategory = await prisma.category.create({
        data: {
          name: childData.name,
          parentId: parentCategory.id,
        },
      });
      createdCategories[childCategory.name] = childCategory;
      console.log(`    ↳ Child: ${childCategory.name}`);
    }
  }

  // ==================== SEED PRODUCTS ====================
  console.log("\n👕 Creating products...");
  const products = [];
  const brandNames = Object.keys(createdBrands);

  for (let i = 0; i < 30; i++) {
    const template = productTemplates[i % productTemplates.length];
    const brandName = getRandomElement(brandNames);
    const brand = createdBrands[brandName];
    const category = createdCategories[template.category];
    const gender = getRandomElement(genders);
    const color = getRandomElement(colors);
    const productSizes = getRandomSizes();

    if (!category) {
      console.log(`  ⚠️ Skipping: Category "${template.category}" not found`);
      continue;
    }

    const product = await prisma.product.create({
      data: {
        title: `${brandName} ${template.title}`,
        description: template.description,
        brandId: brand.id,
        categoryId: category.id,
        gender,
        color,
        price: getRandomPrice(template.category),
        images: getPlaceholderImages(brandName, template.category),
        isArchived: Math.random() < 0.1,
        variants: {
          create: productSizes.map((size, sizeIdx) => ({
            sku: generateSKU(
              brandName,
              template.category,
              color,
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
    console.log(
      `  ✅ ${product.title} | ${product.brand.name} | ${product.category.name} | $${product.price}`
    );
  }

  // ==================== SUMMARY ====================
  console.log("\n" + "=".repeat(50));
  console.log("🎉 Seed complete!");
  console.log(`   📦 Brands: ${Object.keys(createdBrands).length}`);
  console.log(`   📁 Categories: ${Object.keys(createdCategories).length}`);
  console.log(`   👕 Products: ${products.length}`);
  console.log("=".repeat(50));
}

seed()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
