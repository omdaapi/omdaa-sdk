# Omdaa SDK - Run tests and build from repo root
# Usage: make test | make test-js | make test-php | make test-python | make test-go | make build

.PHONY: test test-js test-php test-python test-go build install test-tools validate-mcp sync-mcp-catalog

validate-mcp:
	@node scripts/validate-mcp-catalog.mjs

sync-mcp-catalog:
	@node scripts/fetch-mcp-catalog.mjs
	@node scripts/generate-mcp-tools-doc.mjs
	@node scripts/generate-mail-inventory.mjs
	@node scripts/update-lhm-manifest.mjs

test-tools:
	@bash tools/run-all-tests.sh

test: test-js test-php test-python test-go
	@echo ""
	@echo "All tests passed (JS + PHP + Python + Go)"

test-js:
	@echo "Running JavaScript/TypeScript tests..."
	@cd packages/omdaa-js && npm test

test-php:
	@echo "Running PHP tests..."
	@cd packages/omdaa-php && COMPOSER_ALLOW_SUPERUSER=1 composer test

test-python:
	@echo "Running Python tests..."
	@cd packages/omdaa-python && python3 -m pytest tests/ -v

test-go:
	@echo "Running Go tests..."
	@cd packages/omdaa-go && go test ./...

build: build-js
	@echo "Build complete"

build-js:
	@echo "Building omdaa-js..."
	@cd packages/omdaa-js && npm run build

install: install-js build-js install-php install-python install-root
	@echo "All package dependencies installed"

install-js:
	@cd packages/omdaa-js && npm install

install-root:
	@npm install

install-php:
	@cd packages/omdaa-php && COMPOSER_ALLOW_SUPERUSER=1 composer install

install-python:
	@cd packages/omdaa-python && pip3 install -e ".[dev]" 2>/dev/null || python3 -m pip install -e ".[dev]"
