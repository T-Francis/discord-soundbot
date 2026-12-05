# Image of the bot: one stage for development, one for production (TypeScript compiled and tested while it is built)

# Dependencies, with the tools to compile the audio modules when no prebuilt binary matches
FROM node:24-trixie-slim AS deps
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY app/package.json app/package-lock.json ./
RUN npm ci --no-audit --no-fund

# Runtime: ffmpeg decodes the sounds. The bot works in its current folder (db.json, sounds/, config/config.json),
# so it runs from /data, mounted by compose; the code stays in /app, where it finds its translations.
FROM node:24-trixie-slim AS base
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg && rm -rf /var/lib/apt/lists/*
RUN mkdir /data && chown node:node /data
WORKDIR /data

# Development: src, bin and locales are mounted by compose.override.yaml; nodemon rebuilds and restarts on every change.
# It polls because file notifications do not cross a folder mounted from a Windows drive.
FROM base AS dev
COPY --from=deps --chown=node:node /app /app
COPY --chown=node:node app/tsconfig.json /app/
RUN npm install -g nodemon@3.1.14
USER node
CMD ["nodemon", "--legacy-watch", "--signal", "SIGTERM", "--watch", "/app/src", "--watch", "/app/bin", "--watch", "/app/config/locales", "--ext", "ts,json", "--exec", "npm --prefix /app run build && node /app/dist/bin/soundbot.js"]

# Checks: if the build or a test fails, the production image is not built
FROM deps AS check
COPY app/ ./
RUN npm run build && npm test
RUN npm prune --omit=dev

# Production
FROM base AS prod
ENV NODE_ENV=production
COPY --from=check /app/package.json /app/
COPY --from=check /app/node_modules /app/node_modules
COPY --from=check /app/dist /app/dist
COPY --from=check /app/config/locales /app/config/locales
USER node
CMD ["node", "/app/dist/bin/soundbot.js"]
