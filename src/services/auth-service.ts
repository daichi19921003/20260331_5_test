"use server";

import { createClient } from "@/lib/supabase/server";
import { loginSchema, signupSchema, LoginInput, SignupInput } from "@/lib/validations/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function signIn(formData: LoginInput) {
  const supabase = await createClient();
  const validated = loginSchema.safeParse(formData);

  if (!validated.success) {
    throw new Error("入力内容が正しくありません");
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: validated.data.email,
    password: validated.data.password,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signUp(formData: SignupInput) {
  const supabase = await createClient();
  const validated = signupSchema.safeParse(formData);

  if (!validated.success) {
    throw new Error("入力内容が正しくありません");
  }

  const { error } = await supabase.auth.signUp({
    email: validated.data.email,
    password: validated.data.password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/", "layout");
  // 新規登録後は確認メールが送信される場合が多いが、
  // 今回は簡易化のためそのままログインさせるか、メッセージを表示する
  // Supabaseの設定次第だが、ここでは正常終了を返す
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
