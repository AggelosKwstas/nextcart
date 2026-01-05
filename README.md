1. The Admin Dashboard (Back Office)
Access: Protected (Requires "Admin" Role) Goal: Manage the business, data, and users.

Sidebar Menu Structure & Features:

📊 Dashboard (Overview)

Analytics Charts: Visual graphs using Recharts showing "Total Sales," "Revenue over time," and "Active Users."

Quick Stats: Cards for "Orders Pending," "Low Stock Alerts."

📦 Catalog (Product Management)

Product List (Read): A data table with pagination to view all existing items.

Add/Edit Product (Create/Update): A complex form to upload images (Uploadthing/S3), set prices, inventory, and rich text descriptions.

Inventory Control: Quick-edit inputs to update stock numbers without opening the full product page.

🛒 Orders (Order Management)

Order List: View all incoming orders from customers.

Order Details: See shipping address and purchased items.

Status Control: Buttons to manually update status (e.g., switch Pending → Shipped → Delivered).

👥 Customers

User List: View registered users and their purchase history.

RBAC Settings: Assign roles (e.g., make another user an "Editor" or "Admin").

⚙️ Settings

Store Config: Set tax rates or shipping fees.

2. The Storefront (Public View)
Access: Public (Everyone) Goal: Browse, Search, and Buy.

Navigation & Features:

🏠 Home & Browse (Discovery)

Product Listing Page (PLP): A beautiful grid of products.

Search & Filtering: A sidebar or top bar for customers to filter by Category, Price Range, or "Sort by Newest" (using URL search params).

SEO Meta Tags: Hidden from view but essential—dynamic Open Graph images so links look good when customers share them on social media.

📄 Product Details (PDP)

Dynamic Product Page: product/[slug] that fetches specific data for one item.

Add to Cart: The primary action button.

🛍️ Cart & Checkout (Transaction)

Shopping Cart: A slide-out drawer or page showing selected items (persisted via LocalStorage/Zustand).

Stripe Checkout: The user is redirected to Stripe's secure page to enter credit card details.

👤 User Profile (My Account)

Order History: A simple list for customers to see what they bought previously.

Summary of the "Loop"
Admin creates a product in the Dashboard.

Customer sees it on the Storefront and buys it.

Stripe processes money and tells your database (via Webhook).

Admin sees the new sale in Orders and marks it as shipped.
