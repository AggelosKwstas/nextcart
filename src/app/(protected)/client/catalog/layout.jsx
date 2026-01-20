import Header from "@/components/client-layout/header/header";
import AppBreadcrump from "@/components/client-layout/app-breadcrump";

export default async function ProtectedLayout({ children }) {
  return (
    <div className="flex flex-col min-h-svh w-full">
      <Header />
      <main className="flex-1 flex flex-col">
        <div className="flex-1 mx-4 my-2 bg-sidebar rounded-xl shadow-sm px-6 py-4 space-y-4">
          <AppBreadcrump />
          {children}
        </div>
      </main>
    </div>
  );
}
