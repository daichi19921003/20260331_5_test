import { Toaster } from "@/components/ui/sonner";
import { UserNav } from "@/components/layout/UserNav";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b bg-card py-4 px-6 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">TaskFlow</h1>
          <UserNav user={user} />
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">
        {children}
      </main>
      <Toaster position="top-right" />
    </div>
  );
}
