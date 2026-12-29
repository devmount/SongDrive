#!/usr/bin/env bash
# Builds SongDrive locally, uploads it to a server via SSH, installs dependencies there and restarts the service.
# Configuration is read from deploy.env (see deploy.env.example).
set -euo pipefail
cd "$(dirname "$0")"
source deploy.env
: "${DEPLOY_HOST:?missing in deploy.env}" "${DEPLOY_PATH:?missing in deploy.env}" "${DEPLOY_RESTART:?missing in deploy.env}"

# Don't deploy uncommitted changes
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
	echo "Working tree has uncommitted changes, aborting."
	exit 1
fi

# Use the pnpm version from package.json via npx, so the server only needs npm
PNPM="$(node -p "require('./backend/package.json').packageManager")"
PNPM="${PNPM%%+*}"
# Only allow a plain version, since the value is executed on the server
if [[ ! "$PNPM" =~ ^pnpm@[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
	echo "Unexpected packageManager value in backend/package.json: $PNPM"
	exit 1
fi

echo "Building backend and frontend..."
rm -rf backend/dist
(cd backend && pnpm install --frozen-lockfile && pnpm build)
(cd frontend && pnpm install --frozen-lockfile && pnpm build)

echo "Uploading to $DEPLOY_HOST:$DEPLOY_PATH..."
# Source maps aren't needed in production, also remove ones left over from earlier uploads
rsync -az --delete --delete-excluded --exclude='*.map' backend/dist/ "$DEPLOY_HOST:$DEPLOY_PATH/dist/"
rsync -az backend/package.json backend/pnpm-lock.yaml "$DEPLOY_HOST:$DEPLOY_PATH/"

echo "Installing dependencies and restarting..."
ssh "$DEPLOY_HOST" "cd '$DEPLOY_PATH' && npx --yes $PNPM install --prod --frozen-lockfile && $DEPLOY_RESTART"

echo "Deployment finished."
