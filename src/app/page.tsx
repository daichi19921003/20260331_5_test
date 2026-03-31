import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="py-4 px-6 max-w-5xl mx-auto w-full flex justify-end gap-4">
        {user ? (
          <Button render={<Link href="/dashboard" />} variant="ghost">ダッシュボード</Button>
        ) : (
          <>
            <Button render={<Link href="/login" />} variant="ghost">ログイン</Button>
            <Button render={<Link href="/signup" />}>新規登録</Button>
          </>
        )}
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-2xl mx-auto space-y-10">
        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            TaskFlow
          </h1>
          <p className="text-xl text-slate-600">
            シンプルでモダンなタスク管理ツール。
            あなたの生産性を最大限に高めます。
          </p>
        </div>
        
        <div className="flex gap-4">
          <Button render={<Link href={user ? "/dashboard" : "/login"} />} size="lg" className="rounded-full px-8 text-lg font-bold shadow-lg hover:shadow-xl transition-all">
            {user ? "タスクを管理する" : "今すぐ始める"}
          </Button>
        </div>
      </main>
      
      <footer className="py-8 text-center text-slate-400 text-sm">
        &copy; 2026 TaskFlow Inc.
      </footer>
    </div>
  );
}
