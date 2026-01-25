import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  CircleDashed,
  CheckCircle2,
  Clock,
  Truck,
  PackageCheck,
  XCircle,
} from "lucide-react";

const statusConfig = {
  PENDING: {
    label: "Pending",
    icon: CircleDashed,
    className:
      "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-800",
  },
  PAID: {
    label: "Paid",
    icon: CheckCircle2,
    className:
      "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
  },
  PROCESSING: {
    label: "Processing",
    icon: Clock,
    className:
      "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
  },
  SHIPPED: {
    label: "Shipped",
    icon: Truck,
    className:
      "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20",
  },
  DELIVERED: {
    label: "Delivered",
    icon: PackageCheck,
    className:
      "bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-500/10 dark:text-teal-400 dark:border-teal-500/20",
  },
  CANCELED: {
    label: "Canceled",
    icon: XCircle,
    className:
      "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20",
  },
};

export function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.PENDING;
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn(
        "px-2.5 py-1 gap-1.5 font-semibold transition-all duration-200",
        config.className,
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </Badge>
  );
}
