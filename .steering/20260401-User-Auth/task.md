# タスクリスト: ユーザー認証機能の実装

## フェーズ1: 基礎ロジックの実装
- [x] `src/lib/validations/auth.ts` の作成 (Login/Signup スキーマ)
- [x] `src/services/auth-service.ts` の作成 (`signIn`, `signUp`, `signOut`)
- [x] `src/lib/supabase/middleware.ts` ユーティリティの作成
  - Supabase Auth の SSR ガイドに従い、クッキーを正しく扱うためのミドルウェア用クライアントを作成。

## フェーズ2: UIコンポーネントの実装
- [x] `LoginForm.tsx` の実装
- [x] `SignupForm.tsx` の実装
- [x] `UserNav.tsx` (またはヘッダー用ログイン/ログアウトボタン) の実装

## フェーズ3: ページとルート保護の実装
- [x] `(auth)` ルートグループの作成
  - `/login/page.tsx`
  - `/signup/page.tsx`
- [x] `src/middleware.ts` の実装
  - `/dashboard` 以下の保護
  - 認証済みユーザーの `/login`, `/signup` から `/dashboard` へのリダイレクト

## フェーズ4: 既存機能への統合とテスト
- [x] `src/app/page.tsx` のログイン状態に応じたボタン更新
- [x] タスク作成ができることの最終確認
- [x] リント・型チェック・ビルドの確認

## 実装後の振り返り
- 実装完了日: 2026-04-01
- 計画と実績の差分: 
  - ルート保護のために `src/lib/supabase/middleware.ts` を追加し、Next.js 15+ の SSR ガイドに準拠。
  - Lintエラー（any型等）を修正しながら実装を進めた。
- 学んだこと: 
  - Base UI を使用したコンポーネントでの `render` プロップの重要性を再確認。
  - SSR 環境での Supabase Auth のクッキー管理の複雑さとその解決方法。
- 次回への改善提案: 
  - 認証フローの E2E テストを追加することで、リダイレクトロジックの信頼性を高めたい。
