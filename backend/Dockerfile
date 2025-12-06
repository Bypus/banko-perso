# Backend Dockerfile
FROM node:24-alpine

# Installer les dépendances système pour better-sqlite3 + SQLite CLI
RUN apk add --no-cache python3 make g++ sqlite

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3001

CMD ["npm", "run", "dev"]