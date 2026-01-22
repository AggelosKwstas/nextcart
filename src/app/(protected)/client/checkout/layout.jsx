import CheckoutHeader from "@/components/client-layout/checkout-header";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function ProtectedLayout({ children }) {
  return (
    <div className="flex flex-col min-h-svh w-full">
      <CheckoutHeader />
      <main className="flex-1 flex flex-col">
        <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col px-4">
          <div className="flex flex-col flex-1 py-10">
            <Button variant="ghost" className="w-fit mb-6" asChild>
              <Link href="/client/catalog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Catalog
              </Link>
            </Button>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
