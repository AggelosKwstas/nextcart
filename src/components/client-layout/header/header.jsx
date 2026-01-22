import Image from "next/image";
import Search from "@/components/client-layout/header/search";
import HeaderActions from "@/components/client-layout/header/header-actions";
import { getCartItemsCount } from "@/features/client/cart/api/queries";
import { getCurrentUserId } from "@/lib/auth-utils";

export default async function Header() {
  const userId = await getCurrentUserId();
  const cartItemsCount = await getCartItemsCount(userId);
  return (
    <div className="w-full flex flex-col gap-2 pr-5 h-[85px] bg-sidebar sticky top-0 z-50">
      <div className="container mx-auto  h-full px-4">
        <div className="flex items-center justify-between w-full h-full">
          <Image
            src="/icon.png"
            alt="Logo"
            width={80}
            height={80}
            loading="eager"
          />
          <div className="hidden lg:block">
            <Search />
          </div>
          <HeaderActions cartItemsCount={cartItemsCount} userId={userId} />
        </div>
      </div>
    </div>
  );
}
