FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Shown in the footer colophon.
ARG GIT_SHA=dev
ARG BUILD_DATE
ENV NEXT_TELEMETRY_DISABLED=1 GIT_SHA=$GIT_SHA BUILD_DATE=$BUILD_DATE
RUN npm run build

FROM node:24-alpine
# Links the GHCR package to this repo, so Actions in the repo can push to it.
LABEL org.opencontainers.image.source="https://github.com/rezhanoe/rezhanoe-web"
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/drizzle ./drizzle
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server.js"]
