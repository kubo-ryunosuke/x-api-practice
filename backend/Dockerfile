FROM node:20-alpine

WORKDIR /app

# 依存関係インストール
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Nest CLIはグローバルインストール不要、npm scripts経由で実行
EXPOSE 3000

CMD ["npm", "run", "start:dev"]
