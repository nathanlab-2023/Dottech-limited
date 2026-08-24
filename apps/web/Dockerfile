FROM node:22-alpine AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="${PNPM_HOME}:$PATH"
ENV CI=true
ENV DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dottech

# Next.js uses sharp for image optimization. On Alpine/musl the sharp
# native module requires the libvips C++ runtime to be present at runtime.
RUN apk add --no-cache vips vips-cpp && corepack enable

WORKDIR /app
COPY . .

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_ADMIN_URL
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_ADMIN_URL=${NEXT_PUBLIC_ADMIN_URL}

RUN pnpm install --frozen-lockfile
RUN DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dottech pnpm --filter @dottech/database db:generate
RUN pnpm --filter @dottech/web build

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["sh", "-lc", "cd /app/apps/web && pnpm exec next start -H 0.0.0.0 -p ${PORT:-3000}"]
