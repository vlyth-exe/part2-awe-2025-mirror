# Docker Setup for Laravel-Next.js Monorepo

This document provides comprehensive instructions for running the Laravel-Next.js monorepo application using Docker and Docker Compose.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Docker Services](#docker-services)
- [Common Commands](#common-commands)
- [Development Workflow](#development-workflow)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [Production Deployment](#production-deployment)

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Docker** (version 20.10 or higher)
- **Docker Compose** (version 2.0 or higher)
- **Git** (for cloning the repository)

Verify your installation:

```bash
docker --version
docker compose version
```

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd part2-awe-2025-Wherrett-A
```

### 2. Set Up Environment Variables

Copy the Docker environment file:

```bash
cp .env.docker .env
```

### 3. Generate Laravel Application Key

You need to generate a unique application key for Laravel:

```bash
docker compose run --rm api php artisan key:generate
```

Or using the Makefile:

```bash
make key-generate
```

### 4. Build and Start the Containers

```bash
docker compose up -d --build
```

Or using the Makefile:

```bash
make build
make up
```

Or do everything in one step with the Makefile:

```bash
make init
```

### 5. Run Database Migrations and Seeders

```bash
docker compose exec api php artisan migrate:fresh --seed
```

Or using the Makefile:

```bash
make seed-fresh
```

### 6. Access the Application

Once the containers are running, you can access:

- **Laravel API**: http://localhost:8000
- **Next.js Web**: http://localhost:3000
- **MySQL Database**: localhost:3306
- **Redis**: localhost:6379
- **PHPMyAdmin**: http://localhost:8080

## Project Structure

```
part2-awe-2025-Wherrett-A/
├── apps/
│   ├── api/                 # Laravel API application
│   │   ├── Dockerfile.api  # Docker image definition for API
│   │   ├── .dockerignore   # Docker ignore file
│   │   └── ...
│   └── web/                # Next.js web application
│       ├── Dockerfile.web  # Docker image definition for web
│       ├── .dockerignore   # Docker ignore file
│       └── ...
├── docker-compose.yml      # Development Docker Compose configuration
├── docker-compose.production.yml  # Production Docker Compose configuration
├── .env.docker            # Docker environment variables template
├── Makefile               # Convenient commands for Docker management
└── DOCKER_README.md       # This file
```

## Docker Services

### Development Services

The `docker-compose.yml` file includes the following services:

#### 1. MySQL Database (`mysql`)
- **Image**: mysql:8.0
- **Port**: 3306
- **Purpose**: Stores application data
- **Health Check**: Ensures database is ready before other services start

#### 2. Laravel API (`api`)
- **Image**: Built from `Dockerfile.api`
- **Port**: 8000
- **Purpose**: Backend Laravel application
- **Dependencies**: MySQL, Redis

#### 3. Next.js Web (`web`)
- **Image**: Built from `Dockerfile.web`
- **Port**: 3000
- **Purpose**: Frontend Next.js application
- **Dependencies**: API service

#### 4. Redis (`redis`)
- **Image**: redis:7-alpine
- **Port**: 6379
- **Purpose**: Caching, sessions, and queue management

#### 5. PHPMyAdmin (`phpmyadmin`)
- **Image**: phpmyadmin/phpmyadmin:latest
- **Port**: 8080
- **Purpose**: Database administration interface

#### 6. Laravel Queue Worker (`queue`)
- **Image**: Same as API service
- **Purpose**: Processes background jobs and queues

### Production Services

The `docker-compose.production.yml` includes additional services:

- **Nginx Reverse Proxy**: Routes traffic between API and Web services
- **Laravel Scheduler**: Handles scheduled tasks
- **Redis Commander**: Optional monitoring tool (disabled by default)

## Common Commands

### Using Docker Compose

#### Container Management

```bash
# Start all containers
docker compose up -d

# Stop all containers
docker compose down

# Restart all containers
docker compose restart

# View container status
docker compose ps

# View logs
docker compose logs -f

# View logs for a specific service
docker compose logs -f api
```

#### Database Operations

```bash
# Run migrations
docker compose exec api php artisan migrate

# Fresh migrations (drops tables)
docker compose exec api php artisan migrate:fresh

# Run seeders
docker compose exec api php artisan db:seed

# Rollback migrations
docker compose exec api php artisan migrate:rollback
```

#### Shell Access

```bash
# Access Laravel API container
docker compose exec api bash

# Access Next.js Web container
docker compose exec web sh

# Access MySQL container
docker compose exec mysql mysql -ularavel -psecret
```

### Using the Makefile

The Makefile provides convenient aliases for common operations:

```bash
make help              # Show all available commands
make up                # Start containers
make down              # Stop containers
make restart           # Restart containers
make logs              # View logs
make logs SERVICE=api  # View logs for specific service

# Laravel commands
make key-generate      # Generate Laravel app key
make migrate           # Run migrations
make migrate-fresh     # Fresh migrations
make seed              # Run seeders
make seed-fresh        # Fresh migrations and seeders
make test              # Run Laravel tests

# Shell access
make shell-api         # Access API container
make shell-web         # Access Web container
make shell-db          # Access MySQL container

# Database management
make db-dump           # Dump database to backup file
make db-restore FILE=backup.sql  # Restore database

# Development
make npm-api-install   # Install API Node dependencies
make npm-web-install   # Install Web Node dependencies
make npm-api-build     # Build API frontend assets
make npm-web-build     # Build Web application

# Cleanup
make clean             # Remove all containers, volumes, and images
make clean-volumes     # Remove volumes (WARNING: deletes all data)
```

## Development Workflow

### Initial Setup

1. **Environment Setup**:
   ```bash
   cp .env.docker .env
   # Edit .env to set your specific configurations
   ```

2. **Build and Start**:
   ```bash
   make init
   ```

3. **Verify Setup**:
   - Visit http://localhost:8000 for API
   - Visit http://localhost:3000 for Web
   - Visit http://localhost:8080 for PHPMyAdmin

### Daily Development

1. **Start Containers**:
   ```bash
   make up
   ```

2. **Make Code Changes**:
   - Changes to files are automatically reflected (hot reload)
   - For API: Vite handles frontend asset compilation
   - For Web: Next.js handles hot module replacement

3. **Run Tests**:
   ```bash
   make test
   ```

4. **View Logs**:
   ```bash
   make logs SERVICE=api  # or web
   ```

5. **Stop When Done**:
   ```bash
   make down
   ```

### Updating Dependencies

#### Laravel/PHP Dependencies

```bash
# Update composer dependencies
make composer-update

# Or manually
docker compose exec api composer update
```

#### Node Dependencies

```bash
# Update API Node dependencies
make npm-api-install

# Update Web Node dependencies
make npm-web-install
```

## Configuration

### Environment Variables

The `.env.docker` file contains all the environment variables. Key variables include:

```env
# Application
APP_NAME=Laravel
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=laravel
DB_PASSWORD=secret

# Service Ports
API_PORT=8000
WEB_PORT=3000
REDIS_PORT=6379
PHPMYADMIN_PORT=8080

# Next.js
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Customizing Ports

If you need to change the default ports, modify the `.env` file:

```env
API_PORT=9000      # Change API to port 9000
WEB_PORT=3001      # Change Web to port 3001
```

Then restart the containers:

```bash
make restart
```

### Changing Database Configuration

To use a different database system, update the `.env` file:

```env
DB_CONNECTION=pgsql  # or sqlite
DB_HOST=your-db-host
DB_PORT=5432
DB_DATABASE=your-db-name
DB_USERNAME=your-db-user
DB_PASSWORD=your-db-password
```

You may also need to update the `docker-compose.yml` file to include the appropriate database service.

## Troubleshooting

### Container Won't Start

1. **Check for Port Conflicts**:
   ```bash
   # Check what's using the ports
   netstat -ano | findstr :8000
   ```

2. **View Container Logs**:
   ```bash
   docker compose logs api
   ```

3. **Rebuild Containers**:
   ```bash
   docker compose down
   docker compose build --no-cache
   docker compose up -d
   ```

### Database Connection Issues

1. **Check MySQL Status**:
   ```bash
   docker compose ps mysql
   ```

2. **Wait for MySQL to be Ready**:
   ```bash
   # MySQL has a health check, wait for it to pass
   docker compose ps
   ```

3. **Verify Database Credentials**:
   - Check `.env` file matches MySQL container settings
   - Ensure database exists

4. **Test Connection**:
   ```bash
   make shell-db
   ```

### Permission Issues

If you encounter permission issues with storage directories:

```bash
make fix-permissions
```

### Out of Space

If you run out of disk space:

1. **Clean Docker System**:
   ```bash
   docker system prune -a
   ```

2. **Remove Unused Volumes**:
   ```bash
   docker volume prune
   ```

3. **Clean Build Cache**:
   ```bash
   docker builder prune
   ```

### Slow Performance

1. **Increase Docker Resources**:
   - Go to Docker Desktop settings
   - Increase CPU and Memory allocation
   - Recommended: 4+ CPU cores, 8+ GB RAM

2. **Optimize Docker Compose**:
   - Use volume mounts selectively
   - Avoid mounting `vendor` and `node_modules`

3. **Disable Unused Services**:
   - Comment out services in `docker-compose.yml` that you don't need

## Production Deployment

### Preparation

1. **Generate Production Environment File**:
   ```bash
   cp .env.docker .env.production
   # Edit .env.production with production values
   ```

2. **Set Production Values**:
   ```env
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://your-domain.com
   DB_PASSWORD=strong-unique-password
   ```

3. **Generate Laravel App Key**:
   ```bash
   docker compose -f docker-compose.production.yml run --rm api php artisan key:generate
   ```

### Building Production Images

```bash
# Build production images
docker compose -f docker-compose.production.yml build

# Start production containers
docker compose -f docker-compose.production.yml up -d
```

### Running Production Containers

```bash
# With the Makefile
make build-prod
make prod
```

### SSL/HTTPS Configuration

For production, you'll need to:

1. **Obtain SSL Certificates**:
   - Use Let's Encrypt or your certificate authority
   - Place certificates in `docker/nginx/ssl/`

2. **Configure Nginx**:
   - Create `docker/nginx/nginx.conf` with SSL configuration
   - Update `docker-compose.production.yml` to use Nginx

3. **Update Environment Variables**:
   ```env
   APP_URL=https://your-domain.com
   NEXT_PUBLIC_API_URL=https://api.your-domain.com
   NEXT_PUBLIC_APP_URL=https://your-domain.com
   ```

### Database Backup

Automate backups with a cron job or use:

```bash
# Manual backup
make db-dump

# Restore from backup
make db-restore FILE=backups/db_20250101_120000.sql
```

### Monitoring

Enable Redis Commander for monitoring:

```bash
# Edit docker-compose.production.yml
# Remove the "profiles: - monitoring" line from redis-commander service

# Start with monitoring profile
docker compose --profile monitoring up -d

# Access at http://localhost:8081
```

### Scaling

To scale services:

```bash
# Scale API workers
docker compose -f docker-compose.production.yml up -d --scale api=2 --scale queue=3
```

### Logging

Configure logging in production:

```yaml
# In docker-compose.production.yml
services:
  api:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Laravel Documentation](https://laravel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Makefile Tutorial](https://makefiletutorial.com/)

## Support

If you encounter issues not covered in this document:

1. Check the Docker logs: `make logs SERVICE=<service>`
2. Verify environment variables in `.env`
3. Ensure all prerequisites are installed
4. Review the troubleshooting section above

## License

This Docker setup is part of the Laravel-Next.js monorepo project.
```

This comprehensive DOCKER_README.md provides all the necessary information for setting up, managing, and deploying the Laravel-Next.js monorepo application with Docker. The file covers quick start instructions, detailed command references, development workflows, configuration options, troubleshooting guidance, and production deployment procedures.