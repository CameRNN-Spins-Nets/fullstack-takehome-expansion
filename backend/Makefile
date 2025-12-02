# Use bash for nicer scripting
SHELL := /bin/bash

# Default target
.PHONY: help
help:
	@echo "Available targets:"
	@echo "  run               Run backend locally with cargo"
	@echo "  build             Build backend release binary"
	@echo "  test              Run backend tests"
	@echo "  show-schema       Print GraphQL SDL to verify schema (requires schema.sdl() log)"
	@echo "  db-reset          Reset Postgres via docker-compose (drops volumes)"
	@echo "  db-up             Start Postgres via docker-compose"
	@echo "  db-down           Stop Postgres via docker-compose"

.PHONY: run
run:
	cargo run

.PHONY: build
build:
	cargo build --release

.PHONY: test
test:
	cargo test

.PHONY: show-schema
show-schema:
	cargo run | sed -n '/GraphQL schema:/,$$p'

.PHONY: db-up
db-up:
	docker-compose up -d

.PHONY: db-down
db-down:
	docker-compose down

.PHONY: db-reset
db-reset:
	docker-compose down -v
	docker-compose build --no-cache
	docker-compose up -d
