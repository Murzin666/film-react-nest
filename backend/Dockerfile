FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --only=production

COPY . .

RUN npm run build

COPY public ./public

EXPOSE 3000

# Добавляем скрипт ожидания базы данных
CMD ["sh", "-c", "sleep 10 && node dist/main"]