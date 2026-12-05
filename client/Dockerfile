# syntax=docker/dockerfile:1
# check=skip=InvalidDefaultArgInFrom

ARG NODE_VERSION=22
FROM node:${NODE_VERSION}-trixie-slim AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN mkdir -p public && npm run build

FROM node:${NODE_VERSION}-trixie-slim AS runtime

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --chmod=755 bin/entrypoint.sh /app/bin/entrypoint.sh

USER 1000:1000
EXPOSE 3000
ENTRYPOINT ["/app/bin/entrypoint.sh"]
