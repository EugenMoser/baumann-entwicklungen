# Preview for the customer (Coolify). The live website does not use this: it is
# the content of out/ on the Apache server at IONOS.
FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
# Coolify may set NODE_ENV=production, which would leave out the build tools.
RUN npm ci --include=dev
COPY . .
RUN npm run build

FROM nginx:alpine
COPY preview/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1
