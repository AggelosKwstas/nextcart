import Image from "next/image";
import Search from "@/components/client-layout/header/search";
import ProfileSection from "@/components/client-layout/header/profile-section";

export default function Header() {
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
          <ProfileSection />
        </div>
      </div>
    </div>
  );
}
