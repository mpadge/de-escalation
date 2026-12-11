.PHONY: all help install dev serve build build-public preview preview-public check check-site check-public outdated update

ENGINE=npm

help: ## Show this help
	@printf "Usage:\033[36m make [target]\033[0m\n"
	@grep -E '^[a-zA-Z_%_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

.DEFAULT_GOAL := help

install: ## Install everything to run/build
	$(ENGINE) install

dev: ## Start dev server
	$(ENGINE) run dev

serve: ## Same as 'dev': Start dev server
	$(ENGINE) run dev

build: ## Build static site into _site/
	$(ENGINE) run build

preview: build ## Build, then serve _site/ at http://localhost:8080/de-escalation/
	npx eleventy --serve --quiet

build-public: ## Build the deployed version (no placeholders, no about page) into _site/
	$(ENGINE) run build:public

preview-public: build-public ## Build the deployed version, then serve _site/ at http://localhost:8080/de-escalation/
	SITE_MODE=public npx eleventy --serve --quiet

check: ## Check that PLACEHOLDERS.md matches the placeholders in src/
	./scripts/check-placeholders.sh

check-site: build ## Build, then check _site/ (links, h1/main, no external requests)
	python3 -I scripts/check-site.py

check-public: build-public ## Build the deployed version, then check _site/ (also: no placeholders, no about page, German notice)
	python3 -I scripts/check-site.py --public

outdated: ## Show 'npm outdated' packages
	$(ENGINE) outdated || true

update: ## Update a package: make update pkg=<package-name>
	$(ENGINE) i $(pkg)@latest
	$(ENGINE) install
	$(ENGINE) run build
