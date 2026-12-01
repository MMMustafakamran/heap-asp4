#!/usr/bin/env bash
# Env files CI writes from repo secrets (the workflow's "Write env files" step runs this). Never print a secret.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the runtime and the Agent Spec agents will fail"
umask 077
# Agent Spec agents (OpenAiCompatibleConfig -> api.openai.com) read OPENAI_API_KEY; start-all.sh passes --env-file .env.
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > backend/.env
# Doc: export OPENAI_API_KEY before npx tsx server.ts; start-all.sh sources runtime.env.
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > runtime.env
