import { LayoutList, TrendingUp } from "lucide-react";

export const mainNavItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: TrendingUp,
  },
  {
    title: "Feed",
    url: "/feed",
    icon: LayoutList,
  },
];

export function isPathActive(currentPath, targetPath) {
  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}
