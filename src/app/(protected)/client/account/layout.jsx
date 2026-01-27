import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/client-layout/header/header";
import { Button } from "@/components/ui/button";
import AccountSidebar from "@/features/client/account/components/account-sidebar";

export default async function AccountLayout({ children }) {
  return (
    <div className="flex flex-col min-h-svh w-full">
      <Header />
      <main className="flex-1 flex items-start justify-center py-8 px-4">
        <div className="flex flex-col gap-4 w-full max-w-5xl">
          <div className="flex gap-6 items-start">
            <div className="sticky top-24 w-64 h-fit flex flex-col gap-4">
              <Button variant="ghost" className="w-fit" asChild>
                <Link href="/client/catalog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Catalog
                </Link>
              </Button>
              <div className="bg-sidebar rounded-xl shadow-sm p-6 min-h-[350px]">
                <AccountSidebar />
              </div>
            </div>
            <div className="flex-1 bg-sidebar rounded-xl shadow-sm p-6 min-h-[350px]">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
