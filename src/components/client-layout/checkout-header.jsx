import Image from "next/image";

export default async function CheckoutHeader() {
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
        </div>
      </div>
    </div>
  );
}
