# 開発ガイドライン (Development Guidelines)

## コーディング規約

### 命名規則

#### 変数・関数
**TypeScript/JavaScript**:
- 変数: camelCase、名詞または名詞句 (`taskList`, `isCompleted`)。
- 関数: camelCase、動詞で始まる (`fetchTasks`, `updateTaskStatus`)。
- 定数: UPPER_SNAKE_CASE (`MAX_TASK_LIMIT`, `API_URL`)。
- Boolean: `is`, `has`, `should`で始める (`isEditing`, `hasDueDate`)。

#### クラス・インターフェース
- クラス: PascalCase、名詞 (`TaskService`, `AuthManager`)。
- インターフェース/型: PascalCase (`Task`, `CreateTaskInput`)。
- Reactコンポーネント: PascalCase (`TaskCard`, `SubmitButton`)。

### コードフォーマット
- **インデント**: 2スペース
- **行の長さ**: 最大 100 文字
- **セミコロン**: 必須
- **クォート**: シングルクォート推奨 (JSX内はダブルクォート)

### コメント規約
- **JSDoc**: 複雑なロジックを持つ関数やServer ActionsにはJSDocを記述する。
- **インライン**: 「何」ではなく「なぜ」を説明する。

### エラーハンドリング
- **Server Actions**: `try-catch`で囲み、ユーザー向けのエラーメッセージを返すか、特定の状態を返す。
- **クライアントサイド**: React Hook Form と Zod を使用して、入力時のエラーを即座にフィードバックする。

### UIコンポーネント
- **shadcn/ui & Base UI**: このプロジェクトでは、Base UIベースのshadcn/uiを使用しています。
- **エレメントの合成**: Radix UIの `asChild` ではなく、Base UIの `render` プロップを使用して、レンダリングされる要素をカスタマイズしてください。
  - 例: `<DialogTrigger render={<Button />}>...</DialogTrigger>`

## Git運用ルール

### ブランチ戦略
- `main`: 本番環境。Vercelの本番デプロイ対象。
- `develop`: 開発統合ブランチ。
- `feature/*`: 新機能開発。
- `fix/*`: バグ修正。

### コミットメッセージ規約
Conventional Commitsに準拠する。
- `feat`: 新機能
- `fix`: バグ修正
- `docs`: ドキュメント更新
- `refactor`: コードのリファクタリング
- `test`: テストの追加・修正

例: `feat(task): 期限切れタスクの強調表示機能を実装`

## テスト戦略

### ユニットテスト (Vitest)
- 共通ユーティリティ関数。
- Zodバリデーションロジック。
- ビジネスロジックを切り出した純粋関数。

### E2Eテスト (Playwright)
- ユーザーのハッピーパス（ログイン -> タスク作成 -> 完了 -> ログアウト）。
- フォームのバリデーションエラー表示。

## コードレビュー基準
- [ ] アーキテクチャ図の依存関係に違反していないか。
- [ ] RLS（Row Level Security）が考慮されているか。
- [ ] Server Actionsで適切な権限チェックが行われているか。
- [ ] 不要なクライアントコンポーネント化が行われていないか（可能な限りサーバーコンポーネントを優先）。

## 開発環境セットアップ

### 必要なツール
| ツール | バージョン | インストール方法 |
|--------|-----------|-----------------|
| Node.js | v20.x+ | nvm install 20 |
| npm | latest | (Node.jsに同梱) |
| Supabase CLI | latest | brew install supabase/tap/supabase |

### セットアップ手順
1. リポジトリのクローン
2. `npm install`
3. `cp .env.example .env.local`
4. Supabaseプロジェクトの作成と環境変数の設定
5. `npm run dev`
