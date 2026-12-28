# AI Chat App

AIAPIと連携した、フルスタックのAIチャットWEBアプリです。
フロントエンドをReact / TypeScript で構築し、バックエンド Spring Bootと連携しています。

## リンク
- **公開URL**: https://marutani-yuki.github.io/react-ai-chat-frontend/
- **パックエンドリポジトリ**: https://github.com/marutani-yuki/spring-boot-ai-chat-backend

## 開発の背景

LLMをアプリケーションに組み込み、フロントエンド、バックエンドをすべて作成する経験を積むために開発しました。

## 主な機能
- ユーザー認証
- AIとのリアルタイムチャット、会話の永続化

## 使用技術
### フロントエンド（本リポジトリ）
- **言語 / フレームワーク**: TypeScript / React / Vite
- **スタイリング**: Tailwind CSS v4
- **ホスティング / CI/CD**: GitHub Pages / GitHub Actions

### バックエンド（別リポジトリ）
- **言語 / フレームワーク**: Java /Spring Boot 4.2.0 / Spring AI
- **認証**: Spring Security (セッションベース認証)
- **DB**: PostgreSQL (本番: Neon / ローカル: PostgreSQL 18)
- **AI / インフラ**: Groq API(`openai/gpt-oss-120b`) / Docker / Render

## 技術的なこだわり・工夫した点
- **Spring AI Groq API連携**
- **セッション認証とCROS設定**
- **Tailwindを使ったスタイリング**
