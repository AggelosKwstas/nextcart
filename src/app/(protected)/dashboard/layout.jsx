import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/dashboard-layout/Sidebar/app-sidebar";
import Header from "@/components/dashboard-layout/header";

export default function ProtectedLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-col min-h-svh w-full">
        <Header />
        <main className="flex-1 flex flex-col">
          <div className="flex-1 m-4 bg-sidebar rounded-xl border border-border/50 shadow-sm p-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
