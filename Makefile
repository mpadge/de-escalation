.PHONY: all help lint install dev serve build preview check outdated update

ENGINE=npm

help: ## Show this help
	@printf "Usage:\033[36m make [target]\033[0m\n"
	@grep -E '^[a-zA-Z_%_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

.DEFAULT_GOAL := help

lint: ## Lint all files
	$(ENGINE) run lint

install: ## Install everything to run/build
	$(ENGINE) install

dev: ## Start dev server
	$(ENGINE) run dev

serve: ## Same as 'dev': Start dev server
	$(ENGINE) run dev

build: ## Build static site into out/
	$(ENGINE) run build

preview: build ## Build, then serve out/ locally at http://localhost:8000
	python3 -m http.server 8000 --directory out

check: ## Check that PLACEHOLDERS.md matches the placeholders in src/
	./scripts/check-placeholders.sh

outdated: ## Show 'npm outdated' packages
	$(ENGINE) outdated || true

update: ## Update a package: make update pkg=<package-name>
	$(ENGINE) i $(pkg)@latest
	$(ENGINE) install
	$(ENGINE) run lint
	$(ENGINE) run build
