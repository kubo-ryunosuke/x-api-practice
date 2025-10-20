FROM node:20-alpine

WORKDIR /app

# 依存関係インストール用のキャッシュレイヤー
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# 残りのファイルはローカルのバインドマウントを想定するため runtime でマウント
EXPOSE 5173

CMD ["npm", "run", "dev"]
