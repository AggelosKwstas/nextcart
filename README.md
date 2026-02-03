# NextCart

A modern, full-stack e-commerce application built with Next.js 16 and React 19, featuring real-time interactions, secure payments, and a scalable architecture.

<p align="center">
  <img src="./src/app/icon.png" alt="NextCart Logo" width="200" />
</p>

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-336791?logo=postgresql)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?logo=tailwindcss)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)

## ✨ Features

### Core Features

- **Storefront** - Advanced catalog with URL-based filtering (Nuqs) and search
- **Shopping Cart** - Persistent cart with variant support (size/color) & real-time updates
- **Secure Checkout** - Stripe integration with webhook processing for order handling
- **User Accounts** - Profile management, order history, and saved addresses
- **Wishlist** - Save products for later
- **Real-time Notifications** - Pusher integration for order status updates
- **Responsive Design** - Mobile-first UI using Tailwind CSS v4 and Radix UI
- **SEO Optimized** - Server-side rendering and dynamic metadata

### Authentication & Authorization

- **Better Auth Integration** - Secure email/password and social logins (Google)
- **Role-Based Access Control** - Admin/Client roles for securing dashboard routes
- **Session Management** - Secure cookies and database-backed sessions
- **Protection** - Middleware guards for authenticated and admin-only routes

### Admin Dashboard

- **Product Management** - Create/Edit products with multi-variant support and image uploads
- **Order Management** - detailed order view with status updates (Processing, Shipped, Delivered)
- **Analytics Overview** - Key metrics for store performance
- **Data Tables** - Sortable and filterable tables for efficient data management

---

## 📸 Screenshots

<h3 align="center">Products Catalog</h3>
<p align="center">
  <img src="./public/product_catalog.png" alt="Product Catalog" width="100%" />
</p>

<h3 align="center">Product View</h3>
<p align="center">
  <img src="./public/product_view.png" alt="Product View" width="100%" />
</p>

<h3 align="center">Cart</h3>
<p align="center">
  <img src="./public/cart.png" alt="Cart" width="100%" />
</p>

<h3 align="center">Admin View</h3>
<p align="center">
  <img src="./public/admin_view.png" alt="Admin View" width="100%" />
</p>

---

## 🛠️ Tech Stack

### Frontend

| Technology         | Purpose                       |
| ------------------ | ----------------------------- |
| **React 19**       | UI Framework                  |
| **Next.js 16**     | App Router, Server Components |
| **Tailwind CSS 4** | Styling                       |
| **Radix UI**       | Headless UI Primitives        |
| **Shadcn/ui**      | Component Library             |
| **Nuqs**           | URL-based state management    |
| **Zod + RHF**      | Form validation               |
| **Lucide React**   | Icons                         |
| **Stripe.js**      | Payment Element integration   |

### Backend

| Technology          | Purpose                           |
| ------------------- | --------------------------------- |
| **Next.js Actions** | Server-side mutation logic        |
| **PostgreSQL**      | Relational Database (via Neon)    |
| **Prisma ORM**      | Database access & migrations      |
| **Better-Auth**     | Authentication & Session handling |
| **Stripe**          | Payment processing & Webhooks     |
| **Resend**          | Transactional emails              |
| **Pusher**          | Real-time events                  |
| **Cloudinary**      | Image hosting & optimization      |
| **Sentry**          | Error Tracking & Monitoring       |

### DevOps

| Technology         | Purpose                 |
| ------------------ | ----------------------- |
| **Docker Compose** | Container orchestration |
| **GitHub Actions** | CI/CD pipeline          |
| **pnpm**           | Package manager         |

### Testing

| Technology                | Purpose                    |
| ------------------------- | -------------------------- |
| **Vitest**                | Unit & Integration testing |
| **Playwright**            | End-to-End (E2E) testing   |
| **React Testing Library** | Component testing          |

**Test Commands:**

```bash
pnpm test          # Run unit tests
pnpm test:ui       # Interactive unit test UI
pnpm test:e2e      # Run E2E tests
pnpm test:coverage # Generate coverage report
```

---

## � Project Structure

```
Nextcart/
├── src/
│   ├── app/             # Next.js App Router pages & API routes
│   │   ├── (auth)/      # Authentication pages
│   │   ├── (shop)/      # Storefront pages
│   │   ├── admin/       # Admin dashboard pages
│   │   └── api/         # API endpoints (Webhooks, Auth)
│   ├── features/        # Feature-based architecture
│   │   ├── admin/       # Admin logic (Catalog, Orders)
│   │   ├── auth/        # Auth components & hooks
│   │   └── client/      # Storefront logic (Cart, Products)
│   ├── components/      # Shared UI components
│   ├── lib/             # Utilities & DB clients
│   └── hooks/           # Shared React hooks
├── prisma/              # Database schema & seeds
├── public/              # Static assets
├── tests/               # Test suites
│   ├── e2e/             # Playwright tests
│   └── unit/            # Vitest tests
└── .github/workflows/   # CI/CD pipelines
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL Database (Local or Neon)
- Stripe Account (for payments)
- Cloudinary Account (for images)

### Environment Variables

Create `.env.local` in the root directory:

```env
# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Database
DATABASE_URL="postgresql://..."

# Authentication (Better Auth)
BETTER_AUTH_SECRET="your_secret_key"
BETTER_AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your_google_id"
GOOGLE_CLIENT_SECRET="your_google_secret"

# Payments (Stripe)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# External Services
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
RESEND_API_KEY="re_..."
NEXT_PUBLIC_PUSHER_KEY="your_key"
NEXT_PUBLIC_PUSHER_CLUSTER="eu"
PUSHER_APP_ID="your_app_id"
PUSHER_SECRET="your_secret"
```

---

## 📡 API & Actions Reference

NextCart follows a **Server-Action-first** architecture for mutations and data fetching, ensuring type safety and reduced client-side bundles.

### API Routes (Webhooks & Auth)

| Method | Endpoint               | Description                                          |
| :----- | :--------------------- | :--------------------------------------------------- |
| `POST` | `/api/auth/*`          | Better Auth endpoints (SignIn, SignOut, Session)     |
| `POST` | `/api/webhooks/stripe` | Listens for Stripe events (payment_intent.succeeded) |
| `POST` | `/api/checkout`        | Creates Stripe Checkout Sessions                     |

### Server Actions (Mutations)

**Client Actions**
| Feature | Action | Description |
| :--- | :--- | :--- |
| **Cart** | `addToCart` | Adds item to user's cart (with variant) |
| **Cart** | `updateCartItem` | Updates quantity of a cart item |
| **Cart** | `removeFromCart` | Removes an item from the cart |
| **Checkout** | `createCheckoutSession` | Initiates Stripe Checkout flow |
| **Order** | `createOrder` | Finalizes order creation after payment (Webhook) |
| **Favourites** | `toggleFavouriteAction` | Toggles product favourite status |

**Admin Actions**
| Feature | Action | Description |
| :--- | :--- | :--- |
| **Product** | `createProduct` | Creates a new product with images/variants |
| **Product** | `updateProduct` | Updates existing product details |
| **Product** | `deleteProduct` | Soft deletes a product (or hard delete) |
| **Brand** | `createBrand` | Creates a new brand |
| **Brand** | `updateBrand` | Updates existing brand details |
| **Brand** | `deleteBrandById` | Deletes a brand |
| **Category** | `createCategory` | Creates a new category |
| **Category** | `updateCategory` | Updates existing category details |
| **Category** | `deleteCategoryById` | Deletes a category |

### Data Queries (Read Operations)

**Client Queries**
| Feature | Query | Description |
| :--- | :--- | :--- |
| **Catalog** | `getFilteredProducts` | Fetches products with filters (brand, price, size) |
| **Catalog** | `getProductBySlug` | Fetches detailed product view |
| **Catalog** | `getClientCategoriesCached` | Fetches categories for the storefront |
| **Cart** | `fetchCartItems` | Gets current user's cart items |
| **Favourites**| `getFavouriteIds` | Gets list of favourited product IDs |
| **Account** | `getUserOrders` | Fetches user's order history |
| **Account** | `getUserAddress` | Fetches user's saved shipping address |

**Admin Queries**
| Feature | Query | Description |
| :--- | :--- | :--- |
| **Orders** | `getOrdersCached` | Fetches paginated orders with filters |
| **Orders** | `getOrderCountCached` | Gets total order count for pagination |
| **Brands** | `getBrandsCached` | Fetches paginated brands with search |
| **Categories** | `getCategoriesCached` | Fetches paginated categories with search |

## 🐳 Docker Configuration

We use a straightforward Compose setup:

```yaml
services:
  nextjs:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
      - /app/.next
    env_file:
      - .env.local
```

### Docker Workflow

| Scenario  | Command                     |
| :-------- | :-------------------------- |
| Start Dev | `docker-compose up`         |
| Rebuild   | `docker-compose up --build` |
| Tear Down | `docker-compose down`       |
