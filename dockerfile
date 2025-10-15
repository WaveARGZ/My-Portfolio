# FROM node:18
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
# 依存の再現性を上げるなら npm ci 推奨（lock がある前提）
# RUN npm ci
RUN npm install

COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]
