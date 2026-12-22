# Base
FROM node:22-alpine AS base

RUN apk add --no-cache libc6-compat

ENV COREPACK_HOME=/opt/corepack
RUN corepack enable

WORKDIR /app


# Prune the monorepo
FROM base AS pruner

RUN npm install -g turbo@2

COPY . .
RUN turbo prune server --docker


# Install dependencies and build
FROM base AS builder

COPY --from=pruner /app/out/json/ ./
RUN pnpm install --frozen-lockfile

COPY --from=pruner /app/out/full/ ./

RUN pnpm run db:generate
RUN pnpm exec turbo run build --filter=server...


# Production runtime
FROM base AS runner

ENV NODE_ENV=production

# Allow the non-root user to access Corepack's pnpm cache.
RUN chmod -R a+rX /opt/corepack

COPY --from=builder --chown=node:node /app/ ./

USER node

EXPOSE 3000

CMD ["pnpm", "--filter", "server", "start"]