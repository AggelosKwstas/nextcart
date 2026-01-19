import Image from "next/image";
import Search from "@/components/client-layout/header/search";
import ProfileSection from "@/components/client-layout/header/profile-section";
import { getCartItemsCount } from "@/features/client/cart/api/queries";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function Header() {
  const session = await auth.api.getSession({ headers: await headers() });
  const cartItemsCount = await getCartItemsCount(session?.user?.id);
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
          <ProfileSection
            cartItemsCount={cartItemsCount}
            userId={session?.user?.id}
          />
        </div>
      </div>
    </div>
  );
}
