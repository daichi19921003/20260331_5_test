# 実装計画: タスクの基本操作 (CRUD)

## 要求内容の概要
ユーザーがタスクを作成、表示、編集、完了、削除できる基本機能を実装する。
Supabaseをバックエンドとして使用し、Next.jsのServer Actionsを通じてデータ操作を行う。

## 変更内容の設計
### 1. データモデル・バリデーション
- `src/lib/validations/task.ts` にタスク作成・更新用のZodスキーマを定義。
- タイトルの必須チェック（1〜100文字）、詳細の任意入力、期限の任意入力をバリデーション。

### 2. サービスレイヤー (Server Actions)
- `src/services/task-service.ts` に以下の関数を実装：
  - `getTasks()`: ログインユーザーのタスク一覧を取得。
  - `createTask(data)`: 新規タスクを作成。
  - `updateTask(id, data)`: タスク内容の更新（完了フラグの切り替えも含む）。
  - `deleteTask(id)`: タスクの削除。
- 各操作で `auth.uid()` による権限チェックを行う。
- `revalidatePath('/dashboard')` を使用して、データ更新後にUIを最新化。

### 3. コンポーネント設計
- `src/components/tasks/TaskForm.tsx`: タスク入力フォーム。作成・編集の両方に対応。
- `src/components/tasks/TaskItem.tsx`: 個別のタスク表示。完了切り替え、編集、削除ボタン。
- `src/components/tasks/TaskList.tsx`: `TaskItem` のリスト。空状態の表示も担当。

### 4. ページ統合
- `src/app/(dashboard)/dashboard/page.tsx` で `TaskList` と `TaskForm` (ダイアログ経由など) を表示。

## 実装の順序
1. バリデーションスキーマの作成
2. Server Actions の実装
3. UIコンポーネント（Form, Item, List）の作成
4. ダッシュボードページへの統合
5. 動作確認とエラーハンドリングの改善

## セキュリティ考慮事項
- 全てのデータベース操作において、RLS (Row Level Security) が有効であることを前提としつつ、Server Actions内でもユーザーIDの検証を徹底する。

## テスト計画
- Zodバリデーションの境界値テスト。
- Server Actions のモックテスト（DBモック）。
