"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuantityPicker() {
  const [quantity, setQuantity] = React.useState(1);

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">Quantity</p>
      <div className="flex items-center bg-muted/50 rounded-md w-fit border border-input overflow-hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="h-9 w-9 hover:bg-muted text-muted-foreground hover:text-foreground"
        >
          <Minus className="h-4 w-4" />
        </Button>

        <div className="w-10 text-center text-sm font-medium tabular-nums">
          {quantity}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setQuantity(quantity + 1)}
          className="h-9 w-9 hover:bg-muted text-muted-foreground hover:text-foreground"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
