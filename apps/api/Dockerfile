FROM node:22-alpine AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="${PNPM_HOME}:$PATH"
ENV CI=true
ENV DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dottech
RUN corepack enable

WORKDIR /app
COPY . .

RUN pnpm install --frozen-lockfile
RUN DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dottech pnpm --filter @dottech/database db:generate
RUN pnpm --filter @dottech/api build

ENV NODE_ENV=production
ENV PORT=4000

EXPOSE 4000

CMD ["sh", "-lc", "cd /app/apps/api && PORT=${PORT:-4000} node --require tsx/cjs src/index.ts"]