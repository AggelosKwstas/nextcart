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

const brands = [
  "Nike",
  "Adidas",
  "Puma",
  "Zara",
  "H&M",
  "Uniqlo",
  "Levi's",
  "Gap",
  "Tommy Hilfiger",
  "Ralph Lauren",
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

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomStock() {
  return Math.floor(Math.random() * 100) + 5;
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

async function seed() {
  console.log("🌱 Starting seed...");
  console.log("📡 Connection string:", connectionString ? "Found" : "Missing");

  // Clear existing products
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  console.log("🗑️  Cleared existing products");

  const products = [];

  for (let i = 0; i < 30; i++) {
    const template = productTemplates[i % productTemplates.length];
    const brand = getRandomElement(brands);
    const gender = getRandomElement(genders);
    const color = getRandomElement(colors);

    const product = await prisma.product.create({
      data: {
        title: `${brand} ${template.title}`,
        description: template.description,
        brand,
        category: template.category,
        gender,
        color,
        images: getPlaceholderImages(brand, template.category),
        isArchived: Math.random() < 0.1,
        variants: {
          create: sizes.map((size) => ({
            size,
            stock: getRandomStock(),
          })),
        },
      },
      include: {
        variants: true,
      },
    });

    products.push(product);
    console.log(
      `✅ Created: ${product.title} (${color}) - ${product.variants.length} variants`
    );
  }

  console.log(
    `\n🎉 Seed complete! Created ${products.length} products with variants.`
  );
}

seed()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
