# codeanima — every target runs in a container. The host needs only Docker + make.
#   make setup   build images and install web dependencies
#   make test    run the tracer tests
#   make dev     start the playground at http://<host>:5173
#   make check   tests + typecheck + build + Pyodide smoke test + lesson check
#   make lessons run every lesson in Pyodide and check its answers
#   make voice   record the spoken stories (Kokoro voice, in a container) into public/voice/
#   make e2e     browser smoke test (headless Chromium in a container)
#   make voice-speed  Kokoro voice speed test for your own browser at http://localhost:8381
#   make stop    stop all codeanima containers

export HOST_UID := $(shell id -u)
export HOST_GID := $(shell id -g)
# Host names that may open the dev server (Vite blocks other Host headers).
export CODEANIMA_ALLOWED_HOSTS := $(shell hostname),$(shell hostname -f 2>/dev/null)

COMPOSE := docker compose
PY      := $(COMPOSE) run --rm py
NODE    := $(COMPOSE) run --rm node

.PHONY: help setup images install test dev dev-bg stop e2e typecheck build smoke lessons captions voice voice-speed check trace prod prod-down shell-py shell-node clean

help:
	@grep -E '^#   make' Makefile | sed 's/^#   //'
	@echo "  make trace FILE=path/to/program.py   print the trace JSON"
	@echo "  make prod        build and run the production image on :8380"
	@echo "  make shell-py | make shell-node      open a shell in a container"
	@echo "  make clean       remove node_modules, build output and copied assets"

setup: images install

images:
	$(COMPOSE) build py node

install:
	$(NODE) npm install

test:
	$(PY) python -m pytest

dev:
	$(COMPOSE) up web

dev-bg:
	$(COMPOSE) up -d web

stop:
	$(COMPOSE) down

# Browser smoke test against the dev server (starts it if needed). Screenshots: apps/e2e/screenshots/
e2e: dev-bg
	$(COMPOSE) --profile e2e run --rm e2e

typecheck:
	$(NODE) npm run typecheck

build:
	$(NODE) npm run build

smoke:
	$(NODE) npm run smoke

# Run every lesson in Pyodide; fail when a lesson no longer matches what Python does.
lessons:
	$(NODE) npm run lessons

# Print every step caption of a lesson: make captions LESSON=recursion (or EXAMPLE=oop-tour)
captions:
	$(COMPOSE) run --rm -e LESSON=$(LESSON) -e EXAMPLE=$(EXAMPLE) node npm run -s captions

# Record the narrator's voice for every spoken text of the written stories. Only new or
# changed texts are recorded; old clips are removed. The clips are in git.
voice:
	$(NODE) npm run -s voice-lines
	$(COMPOSE) --profile tts run --rm tts

# Speed test of the Kokoro voice in your own browser (research for voice on your own code).
# It downloads the model once (about 420 MB), then serves http://localhost:8381.
# From a laptop, tunnel the port first: ssh -L 8381:localhost:8381 <this host>
voice-speed:
	$(COMPOSE) --profile e2e run --rm -p 8381:8381 -w /repo/apps/e2e/research/kokoro e2e \
		sh -c "npm install --no-audit --no-fund >/dev/null && node fetch-model.mjs && node serve.mjs"

check: test typecheck build smoke lessons

trace:
	@test -n "$(FILE)" || (echo "usage: make trace FILE=program.py" && exit 1)
	@$(PY) python -m codeanima_tracer /repo/$(FILE) --indent 2

prod:
	$(COMPOSE) --profile prod up --build -d prod
	@echo "codeanima runs at http://localhost:$${CODEANIMA_PROD_PORT:-8380}"

prod-down:
	$(COMPOSE) --profile prod rm -sf prod

shell-py:
	$(COMPOSE) run --rm py bash

shell-node:
	$(COMPOSE) run --rm node bash

clean:
	$(NODE) sh -c "rm -rf node_modules dist public/pyodide public/codeanima_tracer.py"
