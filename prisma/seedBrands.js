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

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";
const cloudinaryLogo = `https://res.cloudinary.com/${cloudName}/image/upload/v1/products/x6ktetrg3pplatktlzyj.png`;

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
  "Gucci",
  "Prada",
  "Balenciaga",
  "Versace",
  "Armani",
  "Calvin Klein",
  "Lacoste",
  "New Balance",
  "Under Armour",
  "Reebok",
  "Converse",
  "Vans",
  "Supreme",
  "Off-White",
  "Stone Island",
  "The North Face",
  "Patagonia",
  "Columbia",
  "Fila",
  "Asics",
  "Brooks",
  "Skechers",
  "Timberland",
  "Dr. Martens",
  "Birkenstock",
  "Clarks",
  "Hugo Boss",
  "Diesel",
  "G-Star RAW",
  "Lee",
];

async function seedBrands() {
  console.log("🌱 Seeding brands...");

  let count = 0;
  for (const name of brands) {
    await prisma.brand.upsert({
      where: { name },
      update: {},
      create: {
        name,
        logo: cloudinaryLogo,
      },
    });
    count++;
    if (count % 5 === 0) {
      console.log(`  ✓ Processed ${count}/${brands.length} brands...`);
    }
  }

  console.log(`✅ Finished seeding ${count} brands.`);
}

seedBrands()
  .catch((e) => {
    console.error("❌ Seeding brands failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
