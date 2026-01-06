import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/admin-layout/sidebar/app-sidebar";
import Header from "@/components/admin-layout/header/header";
import { assertAdminRole } from "@/lib/guards";

export default async function ProtectedLayout({ children }) {
  await assertAdminRole();

  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-col min-h-svh w-full">
        <Header />
        <main className="flex-1 flex flex-col">
          <div className="flex-1 m-4 bg-sidebar rounded-xl shadow-sm p-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
