# Use bash for nicer scripting
SHELL := /bin/bash

# Default target
.PHONY: help
help:
	@echo "Available targets:"
	@echo "  run               Run frontend dev server"
	@echo "  test              Test components and throughput"
	@echo "  build             Build frontend"
	@echo "  codegen           Regenerate frontend GraphQL types"

.PHONY: run
run:
	npm run dev

.PHONY: build
build:
	npm run build

.PHONY: test
test:
	npm test

.PHONY: codegen
codegen:
	npm run codegen
