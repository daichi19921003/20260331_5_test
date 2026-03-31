# 実装計画: ユーザー認証機能

## 1. 概要
- **機能名**: ユーザー認証 (User Authentication)
- **目的**: アプリケーションへのアクセスを保護し、ユーザーごとにパーソナライズされたタスク管理を実現する。
- **技術スタック**: Supabase Auth, Next.js Server Actions, middleware, Zod, React Hook Form, shadcn/ui

## 2. 変更内容の設計

### データバリデーション (`src/lib/validations/auth.ts`)
- ログインスキーマ: email(必須), password(必須)
- 新規登録スキーマ: email(必須), password(6文字以上), confirmPassword(一致確認)

### サービスレイヤー (`src/services/auth-service.ts`)
- `signUp(data)`: Supabase Auth での新規登録
- `signIn(data)`: Supabase Auth でのログイン
- `signOut()`: ログアウト処理

### UIコンポーネント
- `src/components/auth/LoginForm.tsx`: ログインフォーム (Card, Input, Button)
- `src/components/auth/SignupForm.tsx`: 新規登録フォーム
- `src/components/layout/UserNav.tsx`: ヘッダー用のユーザーメニュー/ボタン

### ルーティングと保護
- `src/app/(auth)/login/page.tsx`: ログインページ
- `src/app/(auth)/signup/page.tsx`: 新規登録ページ
- `src/middleware.ts`: 
  - ログイン済みユーザーが `/login`, `/signup` にアクセスしたら `/dashboard` へリダイレクト
  - 未ログインユーザーが `/dashboard` 以降にアクセスしたら `/login` へリダイレクト

## 3. 影響範囲
- `src/services/task-service.ts`: すでに `getUser()` を使用しているため、認証完了後に正常動作するようになる。
- ルートページ (`/`): ログイン状態に応じてボタンの文言を切り替える。

## 4. リスク・留意事項
- **認証状態の同期**: Client Component で `supabase.auth.onAuthStateChange` を使う必要があるか検討（基本は Server Actions + middleware で完結させる）。
- **機密情報の管理**: `.env.local` の設定（済）。
