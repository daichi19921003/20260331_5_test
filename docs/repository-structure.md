# リポジトリ構造定義書 (Repository Structure Document)

## プロジェクト構造

```
TaskFlow/
├── src/                    # ソースコード
│   ├── app/                # App Router (Pages, Layouts)
│   ├── components/         # Reactコンポーネント (UI, Blocks)
│   ├── hooks/              # カスタムフック
│   ├── lib/                # 外部ライブラリ設定 (Supabase, Utils)
│   ├── services/           # Server Actions / ビジネスロジック
│   ├── types/              # TypeScript型定義
│   └── store/              # 状態管理 (Zustand)
├── docs/                   # プロジェクトドキュメント
├── tests/                  # テストコード
│   ├── unit/               # ユニットテスト
│   └── e2e/                # E2Eテスト (Playwright)
├── public/                 # 静的資産
├── .steering/              # 作業単位の計画・タスク管理
└── config/                 # プロジェクト設定
```

## ディレクトリ詳細

### src/app/ (App Router)
**役割**: ルーティング、レイアウト、各ページの定義。
- `(auth)/`: 認証関連のページ（login, register）。
- `(dashboard)/`: ログイン後のメインページ（dashboard, settings）。
- `layout.tsx`: 全体または各グループの共通レイアウト。
- `page.tsx`: エントリポイント。

### src/components/ (コンポーネント)
**役割**: 再利用可能なUI部品。
- `ui/`: shadcn/uiから生成された基本コンポーネント。
- `tasks/`: タスク固有のコンポーネント（TaskCard, TaskList, TaskForm）。
- `shared/`: アプリ全体で共有するコンポーネント（Header, Footer, Sidebar）。

### src/services/ (Server Actions)
**役割**: データベース操作やビジネスロジック。
- `task-service.ts`: タスクのCRUD操作。
- `auth-service.ts`: プロフィール更新等の認証後処理。

### src/lib/ (ライブラリ)
**役割**: 外部ツールの初期化とユーティリティ。
- `supabase/`: `client.ts` (Client Component用), `server.ts` (Server Action/Component用)。
- `utils.ts`: クラス名の結合や日付フォーマット等の汎用関数。

### docs/ (ドキュメント)
**配置ドキュメント**:
- `product-requirements.md`: プロダクト要求定義書
- `functional-design.md`: 機能設計書
- `architecture.md`: アーキテクチャ設計書
- `repository-structure.md`: リポジトリ構造定義書
- `development-guidelines.md`: 開発ガイドライン
- `glossary.md`: 用語集

## ファイル配置規則

| ファイル種別 | 配置先 | 命名規則 | 例 |
|------------|--------|---------|-----|
| Page | `src/app/**/page.tsx` | `page.tsx` 固定 | `src/app/dashboard/page.tsx` |
| Component | `src/components/**/` | PascalCase | `TaskCard.tsx` |
| Server Action | `src/services/` | kebab-case | `task-service.ts` |
| Hook | `src/hooks/` | camelCase (use*) | `useTasks.ts` |
| Type | `src/types/` | kebab-case | `task.ts` |

## 命名規則

### ディレクトリ名
- 原則 kebab-case。
- Next.jsの（）グループなどは例外。

### ファイル名
- Reactコンポーネント: PascalCase (`TaskForm.tsx`)。
- その他（Script, Service, Hook）: kebab-case (`format-date.ts`, `use-tasks.ts`)。

## 依存関係のルール

### レイヤー間の依存
```
src/app (UI)
    ↓
src/services (Server Actions)
    ↓
src/lib/supabase (Data Layer)
```

**禁止事項**:
- `src/services` から `src/app` (Page) を直接参照すること。
- クライアントコンポーネントから直接 Supabase Server Client を使用すること。

## スケーリング戦略
- 機能が増えた場合、`src/services/task/` のようにディレクトリを掘り、ファイルを分割する（例: `create-task.ts`, `delete-task.ts`）。
- コンポーネントが巨大化した場合は、`src/components/tasks/TaskCard/index.tsx` のようにコンポーネント単位でディレクトリを分ける。
