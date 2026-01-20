#!/bin/bash

# Docker Setup and Verification Script for Laravel-Next.js Monorepo
# This script automates the Docker environment setup and verification

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Script version
VERSION="1.0.0"

# Print banner
print_banner() {
    echo -e "${BLUE}"
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║                                                           ║"
    echo "║   Laravel-Next.js Docker Setup Script v${VERSION}               ║"
    echo "║                                                           ║"
    echo "╚═══════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
}

# Print section header
print_section() {
    echo ""
    echo -e "${BLUE}═══ $1 ═══${NC}"
    echo ""
}

# Print success message
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

# Print error message
print_error() {
    echo -e "${RED}✗ $1${NC}"
}

# Print warning message
print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

# Print info message
print_info() {
    echo -e "ℹ $1"
}

# Check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check Docker installation
check_docker() {
    print_section "Checking Docker Installation"

    if command_exists docker; then
        DOCKER_VERSION=$(docker --version | awk '{print $3}' | sed 's/,//')
        print_success "Docker is installed (version: $DOCKER_VERSION)"

        # Check if Docker daemon is running
        if docker info >/dev/null 2>&1; then
            print_success "Docker daemon is running"
        else
            print_error "Docker daemon is not running. Please start Docker."
            exit 1
        fi
    else
        print_error "Docker is not installed. Please install Docker from https://docs.docker.com/get-docker/"
        exit 1
    fi
}

# Check Docker Compose installation
check_docker_compose() {
    print_section "Checking Docker Compose Installation"

    if docker compose version >/dev/null 2>&1; then
        COMPOSE_VERSION=$(docker compose version --short)
        print_success "Docker Compose is installed (version: $COMPOSE_VERSION)"
    elif command_exists docker-compose; then
        COMPOSE_VERSION=$(docker-compose --version | awk '{print $3}' | sed 's/,//')
        print_success "Docker Compose (standalone) is installed (version: $COMPOSE_VERSION)"
        print_warning "Note: This script uses 'docker compose' (v2). You may need to adjust commands."
        DOCKER_COMPOSE="docker-compose"
    else
        print_error "Docker Compose is not installed. Please install Docker Compose from https://docs.docker.com/compose/install/"
        exit 1
    fi
}

# Check system resources
check_system_resources() {
    print_section "Checking System Resources"

    # Check available memory
    if command_exists free; then
        TOTAL_MEM=$(free -g | awk '/^Mem:/{print $2}')
        print_success "Total system memory: ${TOTAL_MEM}GB"

        if [ "$TOTAL_MEM" -lt 4 ]; then
            print_warning "Less than 4GB of memory detected. Docker performance may be affected."
        fi
    elif command_exists sysctl; then
        TOTAL_MEM=$(sysctl -n hw.memsize 2>/dev/null | awk '{print $1/1024/1024/1024}')
        if [ -n "$TOTAL_MEM" ]; then
            print_success "Total system memory: ${TOTAL_MEM}GB"
        fi
    fi

    # Check disk space
    DISK_USAGE=$(df -h . | awk 'NR==2 {print $5}' | sed 's/%//')
    print_success "Disk usage: ${DISK_USAGE}%"

    if [ "$DISK_USAGE" -gt 80 ]; then
        print_warning "Disk usage is high. Consider freeing up some space."
    fi

    # Check CPU cores
    if command_exists nproc; then
        CPU_CORES=$(nproc)
        print_success "CPU cores: ${CPU_CORES}"
    fi
}

# Check port availability
check_ports() {
    print_section "Checking Port Availability"

    PORTS=(3306 6379 8000 3000 8080)
    SERVICES=("MySQL" "Redis" "API" "Web" "PHPMyAdmin")

    for i in "${!PORTS[@]}"; do
        PORT=${PORTS[$i]}
        SERVICE=${SERVICES[$i]}

        if command_exists lsof; then
            if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
                print_warning "Port $PORT ($SERVICE) is already in use"
                read -p "Do you want to change the port for $SERVICE? (y/n): " -n 1 -r
                echo
                if [[ $REPLY =~ ^[Yy]$ ]]; then
                    read -p "Enter new port for $SERVICE: " NEW_PORT
                    if [[ -n "$NEW_PORT" && "$NEW_PORT" =~ ^[0-9]+$ ]]; then
                        # Update .env file if it exists
                        if [ -f .env ]; then
                            case $PORT in
                                3306) sed -i.bak "s/^DB_PORT=.*/DB_PORT=$NEW_PORT/" .env ;;
                                6379) sed -i.bak "s/^REDIS_PORT=.*/REDIS_PORT=$NEW_PORT/" .env ;;
                                8000) sed -i.bak "s/^API_PORT=.*/API_PORT=$NEW_PORT/" .env ;;
                                3000) sed -i.bak "s/^WEB_PORT=.*/WEB_PORT=$NEW_PORT/" .env ;;
                                8080) sed -i.bak "s/^PHPMYADMIN_PORT=.*/PHPMYADMIN=$NEW_PORT/" .env ;;
                            esac
                            print_success "Updated port to $NEW_PORT in .env file"
                        fi
                    else
                        print_error "Invalid port number"
                    fi
                fi
            else
                print_success "Port $PORT ($SERVICE) is available"
            fi
        else
            print_info "Cannot check port $PORT (lsof not available)"
        fi
    done
}

# Setup environment files
setup_environment() {
    print_section "Setting Up Environment Files"

    # Copy .env.docker to .env if it doesn't exist
    if [ ! -f .env ]; then
        if [ -f .env.docker ]; then
            cp .env.docker .env
            print_success "Created .env file from .env.docker"
            print_warning "Please review and update the .env file with your specific settings"
        else
            print_error ".env.docker file not found"
            exit 1
        fi
    else
        print_info ".env file already exists, skipping creation"
    fi

    # Create necessary directories
    print_info "Creating necessary directories..."
    mkdir -p backups
    mkdir -p apps/api/storage/logs
    mkdir -p apps/api/storage/framework/cache
    mkdir -p apps/api/storage/framework/sessions
    mkdir -p apps/api/storage/framework/views
    print_success "Created necessary directories"
}

# Generate Laravel application key
generate_app_key() {
    print_section "Generating Laravel Application Key"

    # Check if APP_KEY is set in .env
    if grep -q "^APP_KEY=base64:" .env; then
        print_info "APP_KEY already exists in .env"
        read -p "Do you want to regenerate it? (y/n): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            docker compose run --rm api php artisan key:generate
            print_success "Application key regenerated"
        fi
    else
        print_info "Generating new application key..."
        docker compose run --rm api php artisan key:generate
        print_success "Application key generated"
    fi
}

# Build Docker images
build_images() {
    print_section "Building Docker Images"

    print_info "This may take several minutes on first run..."
    docker compose build

    if [ $? -eq 0 ]; then
        print_success "Docker images built successfully"
    else
        print_error "Failed to build Docker images"
        exit 1
    fi
}

# Start containers
start_containers() {
    print_section "Starting Docker Containers"

    docker compose up -d

    if [ $? -eq 0 ]; then
        print_success "Containers started successfully"
    else
        print_error "Failed to start containers"
        exit 1
    fi
}

# Wait for services to be ready
wait_for_services() {
    print_section "Waiting for Services to be Ready"

    MAX_ATTEMPTS=30
    ATTEMPT=0

    echo "Waiting for MySQL to be ready..."
    while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
        if docker compose exec -T mysql mysqladmin ping -h localhost --silent; then
            print_success "MySQL is ready"
            break
        fi
        ATTEMPT=$((ATTEMPT + 1))
        echo -n "."
        sleep 2
    done

    if [ $ATTEMPT -eq $MAX_ATTEMPTS ]; then
        print_error "MySQL did not become ready in time"
        exit 1
    fi

    ATTEMPT=0
    echo ""
    echo "Waiting for Redis to be ready..."
    while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
        if docker compose exec -T redis redis-cli ping >/dev/null 2>&1; then
            print_success "Redis is ready"
            break
        fi
        ATTEMPT=$((ATTEMPT + 1))
        echo -n "."
        sleep 2
    done

    if [ $ATTEMPT -eq $MAX_ATTEMPTS ]; then
        print_error "Redis did not become ready in time"
        exit 1
    fi
}

# Run database migrations
run_migrations() {
    print_section "Running Database Migrations"

    read -p "Do you want to run database migrations? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        docker compose exec api php artisan migrate:fresh --seed

        if [ $? -eq 0 ]; then
            print_success "Migrations and seeders completed successfully"
        else
            print_error "Failed to run migrations"
            exit 1
        fi
    else
        print_warning "Skipping migrations"
    fi
}

# Display service status
show_status() {
    print_section "Service Status"

    docker compose ps
}

# Display access information
show_access_info() {
    print_section "Access Information"

    echo -e "${GREEN}Your application is now ready!${NC}"
    echo ""
    echo "You can access the following services:"
    echo ""
    echo -e "  ${BLUE}Laravel API:${NC}       http://localhost:${API_PORT:-8000}"
    echo -e "  ${BLUE}Next.js Web:${NC}       http://localhost:${WEB_PORT:-3000}"
    echo -e "  ${BLUE}MySQL:${NC}            localhost:${DB_PORT:-3306}"
    echo -e "  ${BLUE}Redis:${NC}            localhost:${REDIS_PORT:-6379}"
    echo -e "  ${BLUE}PHPMyAdmin:${NC}       http://localhost:${PHPMYADMIN_PORT:-8080}"
    echo ""
    echo "PHPMyAdmin Credentials:"
    echo "  Host: mysql"
    echo "  Username: laravel"
    echo "  Password: secret"
    echo ""
    echo -e "${YELLOW}Useful Commands:${NC}"
    echo "  docker compose logs -f              # View logs"
    echo "  docker compose stop                 # Stop containers"
    echo "  docker compose restart              # Restart containers"
    echo "  docker compose exec api bash        # Access API shell"
    echo "  docker compose exec web sh          # Access Web shell"
    echo "  make help                           # Show Makefile commands (if available)"
    echo ""
}

# Run health checks
run_health_checks() {
    print_section "Running Health Checks"

    # Check API health
    if curl -s -f http://localhost:${API_PORT:-8000} >/dev/null; then
        print_success "API is responding"
    else
        print_warning "API may not be fully ready yet"
    fi

    # Check Web health
    if curl -s -f http://localhost:${WEB_PORT:-3000} >/dev/null; then
        print_success "Web is responding"
    else
        print_warning "Web may not be fully ready yet"
    fi

    # Check container status
    UNHEALTHY=$(docker compose ps --format json | grep -c '"Health":"unhealthy"' || true)
    if [ "$UNHEALTHY" -eq 0 ]; then
        print_success "All containers are healthy"
    else
        print_warning "$UNHEALTHY container(s) are unhealthy"
    fi
}

# Cleanup function
cleanup() {
    print_section "Cleanup"

    read -p "Do you want to remove all containers and volumes? This will delete all data! (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        docker compose down -v
        print_success "Cleanup complete"
    else
        print_info "Cleanup cancelled"
    fi
}

# Main function
main() {
    print_banner

    # Parse command line arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            --skip-checks)
                SKIP_CHECKS=true
                shift
                ;;
            --skip-build)
                SKIP_BUILD=true
                shift
                ;;
            --skip-migrations)
                SKIP_MIGRATIONS=true
                shift
                ;;
            --cleanup)
                cleanup
                exit 0
                ;;
            --help)
                echo "Usage: $0 [OPTIONS]"
                echo ""
                echo "Options:"
                echo "  --skip-checks          Skip system checks"
                echo "  --skip-build           Skip building images"
                echo "  --skip-migrations      Skip database migrations"
                echo "  --cleanup              Remove all containers and volumes"
                echo "  --help                 Show this help message"
                echo ""
                exit 0
                ;;
            *)
                print_error "Unknown option: $1"
                echo "Use --help for usage information"
                exit 1
                ;;
        esac
    done

    # Run checks
    if [ "$SKIP_CHECKS" != true ]; then
        check_docker
        check_docker_compose
        check_system_resources
        check_ports
    fi

    # Setup environment
    setup_environment

    # Build images
    if [ "$SKIP_BUILD" != true ]; then
        build_images
    fi

    # Start containers
    start_containers

    # Wait for services
    wait_for_services

    # Generate app key
    generate_app_key

    # Run migrations
    if [ "$SKIP_MIGRATIONS" != true ]; then
        run_migrations
    fi

    # Show status
    show_status

    # Run health checks
    run_health_checks

    # Show access information
    show_access_info

    # Success message
    echo ""
    echo -e "${GREEN}═══════════════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}               Setup completed successfully!                  ${NC}"
    echo -e "${GREEN}═══════════════════════════════════════════════════════════${NC}"
    echo ""
}

# Run main function
main "$@"
