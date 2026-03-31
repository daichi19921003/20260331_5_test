import { Toaster } from "@/components/ui/sonner";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b bg-card py-4 px-6">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">TaskFlow</h1>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">
        {children}
      </main>
      <Toaster position="top-right" />
    </div>
  );
}
