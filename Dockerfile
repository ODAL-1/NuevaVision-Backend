FROM registry.access.redhat.com/ubi9/nodejs-20 AS builder
WORKDIR /opt/app-root/src
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM registry.access.redhat.com/ubi9/nodejs-20
WORKDIR /opt/app-root/src
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /opt/app-root/src/dist ./dist
ENV PORT=8080
EXPOSE 8080
CMD ["node", "dist/main.js"]
