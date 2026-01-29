import Image from "next/image";

export default function Footer() {
  return (
    <div className="w-full pt-8 flex justify-between items-center border-t border-border">
      <Image
        src="/icon.png"
        alt="Logo"
        width={80}
        height={80}
        loading="eager"
      />
      <p className="text-muted-foreground text-sm">
        ©{new Date().getFullYear()} NextCart. Made with ❤️ by Aggelos.
      </p>
    </div>
  );
}
