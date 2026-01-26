"use client";

import { Button } from "@/components/ui/button";
import { Ellipsis } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DeleteOrder from "./delete-order";
import EditOrder from "./edit-order";

export default function OrderTableActions({ order }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <EditOrder order={order} />
        <DeleteOrder order={order} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
