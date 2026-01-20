# Makefile for Laravel-Next.js Monorepo Docker Management
# This Makefile provides convenient commands for managing your Docker containers

.PHONY: help build up down restart logs shell api-shell web-shell db-shell install-deps migrate seed test clean

# Default target
.DEFAULT_GOAL := help

# Variables
APP_NAME := laravel
DOCKER_COMPOSE := docker-compose
ENV_FILE := .env.docker

# Colors for output
GREEN := \033[0;32m
BLUE := \033[0;34m
YELLOW := \033[0;33m
NC := \033[0m # No Color

help: ## Show this help message
	@echo "$(BLUE)Laravel-Next.js Docker Management$(NC)"
	@echo "$(GREEN)Available targets:$(NC)"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(YELLOW)%-20s$(NC) %s\n", $$1, $$2}'

build: ## Build Docker containers
	@echo "$(BLUE)Building Docker containers...$(NC)"
	$(DOCKER_COMPOSE) build
	@echo "$(GREEN)Build complete!$(NC)"

up: ## Start Docker containers
	@echo "$(BLUE)Starting Docker containers...$(NC)"
	$(DOCKER_COMPOSE) up -d
	@echo "$(GREEN)Containers started!$(NC)"
	@echo "$(BLUE)API: http://localhost:8000$(NC)"
	@echo "$(BLUE)Web: http://localhost:3000$(NC)"
	@echo "$(BLUE)MySQL: localhost:3306$(NC)"
	@echo "$(BLUE)Redis: localhost:6379$(NC)"
	@echo "$(BLUE)PHPMyAdmin: http://localhost:8080$(NC)"

down: ## Stop Docker containers
	@echo "$(BLUE)Stopping Docker containers...$(NC)"
	$(DOCKER_COMPOSE) down
	@echo "$(GREEN)Containers stopped!$(NC)"

restart: down up ## Restart Docker containers

logs: ## Show Docker logs (use 'make logs SERVICE=api' for specific service)
	@if [ -z "$(SERVICE)" ]; then \
		$(DOCKER_COMPOSE) logs -f; \
	else \
		$(DOCKER_COMPOSE) logs -f $(SERVICE); \
	fi

# Shell access
shell-api: ## Access Laravel API container shell
	@echo "$(BLUE)Accessing API container shell...$(NC)"
	$(DOCKER_COMPOSE) exec api /bin/bash

shell-web: ## Access Next.js Web container shell
	@echo "$(BLUE)Accessing Web container shell...$(NC)"
	$(DOCKER_COMPOSE) exec web sh

shell-db: ## Access MySQL container shell
	@echo "$(BLUE)Accessing MySQL container shell...$(NC)"
	$(DOCKER_COMPOSE) exec mysql mysql -ularavel -psecret

# Laravel commands
key-generate: ## Generate Laravel application key
	@echo "$(BLUE)Generating Laravel application key...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan key:generate

migrate: ## Run Laravel migrations
	@echo "$(BLUE)Running Laravel migrations...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan migrate

migrate-fresh: ## Run Laravel migrations (fresh - drops tables)
	@echo "$(BLUE)Running Laravel migrations (fresh)...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan migrate:fresh

migrate-rollback: ## Rollback Laravel migrations
	@echo "$(BLUE)Rolling back Laravel migrations...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan migrate:rollback

seed: ## Run Laravel database seeders
	@echo "$(BLUE)Running Laravel database seeders...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan db:seed

seed-fresh: ## Run migrations and seeders (fresh)
	@echo "$(BLUE)Running Laravel migrations and seeders (fresh)...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan migrate:fresh --seed

tinker: ## Run Laravel Tinker
	@echo "$(BLUE)Starting Laravel Tinker...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan tinker

cache-clear: ## Clear Laravel application cache
	@echo "$(BLUE)Clearing Laravel cache...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan cache:clear

config-clear: ## Clear Laravel configuration cache
	@echo "$(BLUE)Clearing Laravel configuration cache...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan config:clear

route-clear: ## Clear Laravel route cache
	@echo "$(BLUE)Clearing Laravel route cache...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan route:clear

optimize: ## Optimize Laravel application
	@echo "$(BLUE)Optimizing Laravel application...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan optimize

# Composer commands
composer-install: ## Install Laravel Composer dependencies
	@echo "$(BLUE)Installing Laravel Composer dependencies...$(NC)"
	$(DOCKER_COMPOSE) exec api composer install

composer-update: ## Update Laravel Composer dependencies
	@echo "$(BLUE)Updating Laravel Composer dependencies...$(NC)"
	$(DOCKER_COMPOSE) exec api composer update

composer-dump-autoload: ## Dump Composer autoload
	@echo "$(BLUE)Dumping Composer autoload...$(NC)"
	$(DOCKER_COMPOSE) exec api composer dump-autoload

# NPM commands for API (Laravel Vite)
npm-api-install: ## Install Node dependencies for Laravel API
	@echo "$(BLUE)Installing Node dependencies for Laravel API...$(NC)"
	$(DOCKER_COMPOSE) exec api npm install

npm-api-build: ## Build Laravel frontend assets
	@echo "$(BLUE)Building Laravel frontend assets...$(NC)"
	$(DOCKER_COMPOSE) exec api npm run build

npm-api-dev: ## Run Laravel Vite dev server
	@echo "$(BLUE)Starting Laravel Vite dev server...$(NC)"
	$(DOCKER_COMPOSE) exec api npm run dev

# NPM commands for Web (Next.js)
npm-web-install: ## Install Node dependencies for Next.js Web
	@echo "$(BLUE)Installing Node dependencies for Next.js Web...$(NC)"
	$(DOCKER_COMPOSE) exec web npm install

npm-web-build: ## Build Next.js Web application
	@echo "$(BLUE)Building Next.js Web application...$(NC)"
	$(DOCKER_COMPOSE) exec web npm run build

npm-web-dev: ## Run Next.js dev server (restart container)
	@echo "$(BLUE)Restarting Next.js container with dev mode...$(NC)"
	$(DOCKER_COMPOSE) restart web

# Testing
test: ## Run Laravel tests
	@echo "$(BLUE)Running Laravel tests...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan test

test-coverage: ## Run Laravel tests with coverage
	@echo "$(BLUE)Running Laravel tests with coverage...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan test --coverage

# Database management
db-dump: ## Dump database to SQL file
	@echo "$(BLUE)Dumping database...$(NC)"
	mkdir -p backups
	$(DOCKER_COMPOSE) exec -T mysql mysqldump -ularavel -psecret laravel > backups/db_$(shell date +%Y%m%d_%H%M%S).sql
	@echo "$(GREEN)Database backed up!$(NC)"

db-restore: ## Restore database from SQL file (usage: make db-restore FILE=backup.sql)
	@echo "$(BLUE)Restoring database from $(FILE)...$(NC)"
	$(DOCKER_COMPOSE) exec -T mysql mysql -ularavel -psecret laravel < $(FILE)
	@echo "$(GREEN)Database restored!$(NC)"

# Cleanup
clean: ## Remove all Docker containers, volumes, and images
	@echo "$(YELLOW)This will remove all containers, volumes, and images. Are you sure?$(NC)"
	@read -p "Press 'y' to continue: " REPLY; \
	if [ "$$REPLY" = "y" ]; then \
		$(DOCKER_COMPOSE) down -v --rmi all --remove-orphans; \
		echo "$(GREEN)Cleanup complete!$(NC)"; \
	fi

clean-volumes: ## Remove Docker volumes (WARNING: deletes all data)
	@echo "$(YELLOW)This will delete all volumes including database data. Are you sure?$(NC)"
	@read -p "Press 'y' to continue: " REPLY; \
	if [ "$$REPLY" = "y" ]; then \
		docker volume rm $$(docker volume ls -q | grep $(APP_NAME)); \
		echo "$(GREEN)Volumes removed!$(NC)"; \
	fi

# Environment
env-copy: ## Copy .env.docker to .env
	@echo "$(BLUE)Copying .env.docker to .env...$(NC)"
	cp .env.docker .env
	@echo "$(GREEN).env file created!$(NC)"

# Status
status: ## Show status of Docker containers
	$(DOCKER_COMPOSE) ps

ps: status ## Alias for status

# Quick start for new installations
init: env-copy build up migrate-fresh seed ## Initialize the project (copy env, build, start, migrate, seed)
	@echo "$(GREEN)Initialization complete!$(NC)"
	@echo "$(BLUE)Your application is ready at:$(NC)"
	@echo "$(GREEN)API: http://localhost:8000$(NC)"
	@echo "$(GREEN)Web: http://localhost:3000$(NC)"

# Production build
build-prod: ## Build production images
	@echo "$(BLUE)Building production images...$(NC)"
	$(DOCKER_COMPOSE) -f docker-compose.yml build

# Development helpers
dev: up ## Alias for 'up'
prod: build-prod up ## Build production images and start containers

# Queue management
queue-restart: ## Restart Laravel queue worker
	@echo "$(BLUE)Restarting Laravel queue worker...$(NC)"
	$(DOCKER_COMPOSE) restart queue

queue-work: ## Run queue worker manually (one-time)
	@echo "$(BLUE)Running queue worker...$(NC)"
	$(DOCKER_COMPOSE) exec api php artisan queue:work --tries=3 --timeout=90

# Storage permissions
fix-permissions: ## Fix storage permissions
	@echo "$(BLUE)Fixing storage permissions...$(NC)"
	$(DOCKER_COMPOSE) exec api chown -R www-data:www-data /var/www/html/apps/api/storage
	$(DOCKER_COMPOSE) exec api chmod -R 775 /var/www/html/apps/api/storage
	@echo "$(GREEN)Permissions fixed!$(NC)"
