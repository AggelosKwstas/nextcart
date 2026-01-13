import Header from "@/components/client-layout/header/header";

export default function ProtectedLayout({ children }) {
  return (
    <div className="flex flex-col min-h-svh w-full">
      <Header />
      <main className="flex-1 flex flex-col">
        <div className="flex-1 m-4 bg-sidebar rounded-xl shadow-sm p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
