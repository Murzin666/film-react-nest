FROM node:20-alpine AS builder

RUN npm install -g pnpm

WORKDIR /app

COPY package.json ./

RUN pnpm install

COPY . .

ARG VITE_API_URL="/api"

RUN VITE_API_URL=${VITE_API_URL} pnpm exec vite build

FROM alpine:latest
WORKDIR /app
COPY --from=builder /app/dist .