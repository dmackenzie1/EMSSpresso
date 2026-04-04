FROM node:22-alpine

WORKDIR /app

COPY apps/server/package*.json ./
RUN npm ci --omit=dev

COPY apps/server/src ./src

EXPOSE 4000

CMD ["npm", "start"]
