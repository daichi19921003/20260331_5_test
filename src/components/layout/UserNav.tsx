"use client";

import { Button } from "@/components/ui/button";
import { signOut } from "@/services/auth-service";
import { toast } from "sonner";
import { useState } from "react";
import { User } from "@supabase/supabase-js";

interface UserNavProps {
  user: User | null;
}

export function UserNav({ user }: UserNavProps) {
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    try {
      await signOut();
    } catch (error) {
      const message = error instanceof Error ? error.message : "ログアウトに失敗しました";
      toast.error(message);
      setLoading(false);
    }
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-muted-foreground hidden sm:inline-block">
        {user.email}
      </span>
      <Button variant="outline" size="sm" onClick={handleSignOut} disabled={loading}>
        {loading ? "ログアウト中..." : "ログアウト"}
      </Button>
    </div>
  );
}
