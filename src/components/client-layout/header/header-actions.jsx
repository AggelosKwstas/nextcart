"use client";

import CartDrawer from "./cart-drawer";
import ProfileDropdown from "./profile-dropdown/profile-dropdown";

export default function HeaderActions({ cartItemsCount, userId }) {
  return (
    <div className="flex items-center gap-3">
      <CartDrawer cartItemsCount={cartItemsCount} userId={userId} />
      <ProfileDropdown />
    </div>
  );
}
