import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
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
          <Button render={<Link href="/dashboard" />} size="lg" className="rounded-full px-8 text-lg font-bold shadow-lg hover:shadow-xl transition-all">
            今すぐ始める
          </Button>
        </div>
      </main>
      
      <footer className="py-8 text-center text-slate-400 text-sm">
        &copy; 2026 TaskFlow Inc.
      </footer>
    </div>
  );
}
