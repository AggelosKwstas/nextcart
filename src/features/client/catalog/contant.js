import { User, Package, Heart } from "lucide-react";

export const DEFAULT_CLIENT_CATALOG_SEARCH_PARAMS = {
  query: "",
  sort: "newest",
  page: "1",
  brand: "nike",
};

export const ACCOUNT_LINKS = [
  {
    label: "Profile",
    icon: User,
    href: "/client/account/profile",
  },
  {
    label: "Orders",
    icon: Package,
    href: "/client/account/orders",
  },
  {
    label: "Favourites",
    icon: Heart,
    href: "/client/account/favourites",
  },
];
