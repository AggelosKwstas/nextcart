import {
  TrendingUp,
  ShoppingCart,
  Package,
  Users,
  Settings,
  Box,
  LayoutGrid,
  Tag,
  SlidersHorizontal,
} from "lucide-react";

export const mainNavItems = [
  {
    title: "Dashboard",
    url: "/admin/dashboard",
    icon: TrendingUp,
  },
];

export const managementNavItems = [
  {
    title: "Orders",
    url: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "Catalog",
    url: "/admin/catalog",
    icon: Package,
    subItems: [
      {
        title: "Products",
        url: "/admin/catalog/products",
        icon: Box,
      },
      {
        title: "Categories",
        url: "/admin/catalog/categories",
        icon: LayoutGrid,
      },
      {
        title: "Brands",
        url: "/admin/catalog/brands",
        icon: Tag,
      },
      {
        title: "Attributes",
        url: "/admin/catalog/attributes",
        icon: SlidersHorizontal,
      },
    ],
  },
  {
    title: "Customers",
    url: "/admin/customers",
    icon: Users,
  },
];

export const settingsNavItems = [
  {
    title: "Settings",
    url: "/admin/settings",
    icon: Settings,
  },
];

export function isPathActive(currentPath, targetPath) {
  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}
