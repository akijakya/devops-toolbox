# docker build -f docker/Dockerfile hello-world
FROM node:20-alpine AS deps

WORKDIR /src

COPY package*.json ./

RUN npm ci --omit=dev

FROM node:20-alpine

LABEL maintainer="akijakya"

WORKDIR /src

COPY --from=deps /src/node_modules ./node_modules
COPY . .

USER node

EXPOSE 3000

ENTRYPOINT ["node", "./server.js"]
