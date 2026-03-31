# 機能設計書 (Functional Design Document)

## システム構成図

```mermaid
graph TB
    User[ユーザー]
    Frontend[Frontend: Next.js]
    Backend[BaaS: Supabase]
    DB[(PostgreSQL)]

    User --> Frontend
    Frontend --> Backend
    Backend --> DB
```

## 技術スタック

| 分類 | 技術 | 選定理由 |
|------|------|----------|
| フレームワーク | Next.js (App Router) | 高速なレンダリングとServer Actionsによるシームレスな開発。 |
| 言語 | TypeScript | 型安全性を確保し、保守性を向上させるため。 |
| スタイリング | Tailwind CSS | 迅速なUI構築とモダンなデザインシステムの実現。 |
| UIコンポーネント | shadcn/ui | 高品質でカスタマイズ可能なベースコンポーネント。 |
| BaaS / DB | Supabase (Auth, DB) | 認証、DB、RLSを統合的に管理でき、開発スピードを最大化できるため。 |
| 状態管理 | Zustand | 軽量で直感的なクライアントサイドの状態管理。 |
| バリデーション | Zod | スキーマベースの型安全なバリデーション。 |

## データモデル定義

### エンティティ: profiles
ユーザーの基本情報を保持します。

```typescript
interface Profile {
  id: string;              // UUID (Supabase Auth ID)
  email: string;           // メールアドレス
  display_name: string;   // 表示名
  created_at: Date;       // 作成日時
  updated_at: Date;       // 更新日時
}
```

### エンティティ: tasks
ユーザーのタスク情報を保持します。

```typescript
interface Task {
  id: string;              // UUID
  user_id: string;         // プロフィールID (FK)
  title: string;           // タスク名
  description: string;     // 詳細説明
  due_date: Date | null;    // 完了期限
  is_completed: boolean;   // 完了フラグ
  created_at: Date;        // 作成日時
  updated_at: Date;        // 更新日時
}
```

### ER図

```mermaid
erDiagram
    profiles ||--o{ tasks : owns
    profiles {
        uuid id PK
        string email
        string display_name
        datetime created_at
        datetime updated_at
    }
    tasks {
        uuid id PK
        uuid user_id FK
        string title
        text description
        datetime due_date
        boolean is_completed
        datetime created_at
        datetime updated_at
    }
```

## コンポーネント設計

### TaskList (Client Component)
**責務**:
- タスク一覧の表示。
- 完了状態の切り替え操作の受付。
- 削除ボタンの提供。

### TaskForm (Client Component)
**責務**:
- 新規タスクの入力フォーム。
- Zodによるバリデーション。
- Server Actionの呼び出し（作成/編集）。

### AuthProvider (Client Component)
**責務**:
- Supabase Authのセッション状態の管理。
- ユーザー情報のグローバル提供。

## ユースケース図

### タスクの新規作成

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant ServerAction
    participant Supabase

    User->>Frontend: タスク名を入力して送信
    Frontend->>Frontend: Zodバリデーション
    Frontend->>ServerAction: createTask(data)
    ServerAction->>Supabase: DBに挿入
    Supabase-->>ServerAction: 成功レスポンス
    ServerAction-->>Frontend: 成功通知 & revalidatePath
    Frontend-->>User: 一覧を更新して表示
```

## 画面遷移図

```mermaid
stateDiagram-v2
    [*] --> Login
    Login --> Dashboard: ログイン成功
    Dashboard --> TaskForm: 「追加」ボタン
    TaskForm --> Dashboard: 保存 / キャンセル
    Dashboard --> TaskDetail: タスククリック
    TaskDetail --> Dashboard: 戻る
    Dashboard --> [*]: ログアウト
```

## API / Server Actions 設計

### createTask(data: CreateTaskSchema)
- 目的: 新規タスクの作成
- 引数: title, description, due_date
- 処理: 現在のユーザーIDを取得し、tasksテーブルに挿入

### updateTask(id: string, data: UpdateTaskSchema)
- 目的: 既存タスクの更新（完了フラグの切り替え含む）
- 引数: id, 更新対象のフィールド
- 処理: ID一致かつユーザーIDが一致するレコードを更新

### deleteTask(id: string)
- 目的: タスクの削除
- 引数: id
- 処理: ID一致かつユーザーIDが一致するレコードを削除

## UI設計

### カラーコーディング
- **Primary**: Indigo/Violet系 (モダンな印象)
- **Error/Urgent**: Red-500 (期限切れ、期限間近)
- **Success**: Emerald-500 (完了済み)
- **Background**: Slate-50/900 (ライト/ダークモード対応)

## セキュリティ考慮事項
- **Row Level Security (RLS)**: tasksテーブルに対して、`auth.uid() == user_id` のポリシーを設定し、他人のタスクにアクセスできないようにする。
- **Server-side Validation**: クライアント側だけでなく、Server Actions内でも再度バリデーションとユーザーチェックを行う。

## エラーハンドリング
- **ネットワークエラー**: トースト通知で「再試行してください」と表示。
- **バリデーションエラー**: 入力フォームの下にエラーメッセージを表示。
- **権限エラー**: ログイン画面にリダイレクト。

## テスト戦略
### ユニットテスト (Vitest)
- Zodスキーマのバリデーションロジック。
- 日付比較（期限間近の判定）ロジック。

### E2Eテスト (Playwright)
- ログインからタスク作成、完了、削除までの一連のフロー。
