# x-api-practice

Docker 上で React (Vite) と NestJS を動かす学習用プロジェクトです。

## ディレクトリ構成

- `frontend/` : Vite + React (TypeScript) のフロントエンド
- `backend/` : NestJS のバックエンド API
- `docker-compose.yml` : フロントエンド・バックエンドを同時に起動する構成

## 必要条件

- Docker / Docker Compose

## 初回セットアップ

依存関係はコンテナ内でインストールするとローカル環境を汚さずに済みます。

```bash
docker compose run --rm frontend npm install
docker compose run --rm backend npm install
```

環境変数などを追加したい場合は `docker-compose.yml` や各 `Dockerfile` を編集してください。

## 開発サーバ起動

```bash
docker compose up --build
```

- フロントエンド: http://localhost:5173
- バックエンド: http://localhost:3000/api/hello

フロントエンドからは `/api/*` へのアクセスがバックエンドにプロキシされます。

## 参考

- `/Users/kubo.ryunosuke/workspace/study/react-tutorial`
