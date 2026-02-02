"use client";

import { useState, useTransition } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { ShoppingCart, X, Loader2 } from "lucide-react";
import { fetchCartItems } from "@/features/client/cart/api/actions";
import CartItem from "@/features/client/cart/components/cart-item";
import Link from "next/link";

export default function CartDrawer({ cartItemsCount, userId }) {
  const [cartItems, setCartItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleOpenChange = (open) => {
    setIsOpen(open);
    if (open && userId) {
      startTransition(async () => {
        const res = await fetchCartItems(userId);
        if (res.success) {
          setCartItems(res.data);
        }
      });
    }
  };

  const removeLocalCartItem = (variantId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.variant.id !== variantId),
    );
  };

  return (
    <Drawer direction="right" open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerTrigger asChild>
        <Button variant="outline" data-testid="cart-trigger">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" />
            <span className="text-sm" data-testid="cart-items-count">
              {cartItemsCount}
            </span>
          </div>
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="border-b">
          <div className="flex items-center justify-between">
            <DrawerTitle>Shopping Cart</DrawerTitle>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon">
                <X className="h-4 w-4" />
              </Button>
            </DrawerClose>
          </div>
          <DrawerDescription>
            Review your items before checkout
          </DrawerDescription>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto p-4">
          {isPending ? (
            <div
              className="flex items-center justify-center h-full py-12"
              data-testid="cart-loading"
            >
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add items to get started
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4" data-testid="cart-items">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  removeLocalCartItem={removeLocalCartItem}
                />
              ))}
            </div>
          )}
        </div>

        <DrawerFooter className="border-t">
          <Link href={"/client/checkout"}>
            <Button
              className="w-full"
              disabled={cartItems.length === 0 || isPending}
              data-testid="checkout-button"
            >
              Checkout
            </Button>
          </Link>
          <DrawerClose asChild>
            <Button variant="outline" className="w-full">
              Continue Shopping
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
