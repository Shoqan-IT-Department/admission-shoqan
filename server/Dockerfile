# syntax=docker/dockerfile:1
# check=skip=InvalidDefaultArgInFrom

ARG NODE_VERSION
FROM node:${NODE_VERSION}-trixie-slim AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:${NODE_VERSION}-trixie-slim AS runtime

WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=1337

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/public ./public
# Strapi's start command validates tsconfig include patterns; keep sources for the runtime copy.
COPY --from=build --chown=node:node /app/src ./src
COPY tsconfig.json ./
COPY --chmod=755 bin/entrypoint.sh /app/bin/entrypoint.sh
RUN mkdir -p public/uploads && chown node:node /app && chown -R node:node public

USER 1000:1000
EXPOSE 1337
ENTRYPOINT ["/app/bin/entrypoint.sh"]
