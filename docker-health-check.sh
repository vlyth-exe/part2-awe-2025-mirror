#!/bin/bash

# Docker Health Check Script for Laravel-Next.js Monorepo
# This script verifies all Docker services are healthy and running properly

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Script version
VERSION="1.0.0"

# Counters
TOTAL_CHECKS=0
PASSED_CHECKS=0
FAILED_CHECKS=0
WARNING_CHECKS=0

# Print banner
print_banner() {
    echo -e "${BLUE}"
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║                                                           ║"
    echo "║   Docker Health Check Script v${VERSION}                    ║"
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
    ((PASSED_CHECKS++))
    ((TOTAL_CHECKS++))
}

# Print error message
print_error() {
    echo -e "${RED}✗ $1${NC}"
    ((FAILED_CHECKS++))
    ((TOTAL_CHECKS++))
}

# Print warning message
print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
    ((WARNING_CHECKS++))
    ((TOTAL_CHECKS++))
}

# Print info message
print_info() {
    echo -e "ℹ $1"
}

# Check if Docker is installed
check_docker_installation() {
    print_section "Checking Docker Installation"

    if command -v docker &> /dev/null; then
        DOCKER_VERSION=$(docker --version | awk '{print $3}' | sed 's/,//')
        print_success "Docker is installed (version: $DOCKER_VERSION)"
        return 0
    else
        print_error "Docker is not installed"
        return 1
    fi
}

# Check if Docker daemon is running
check_docker_daemon() {
    print_section "Checking Docker Daemon"

    if docker info &> /dev/null; then
        print_success "Docker daemon is running"
        return 0
    else
        print_error "Docker daemon is not running. Please start Docker."
        return 1
    fi
}

# Check Docker Compose
check_docker_compose() {
    print_section "Checking Docker Compose"

    if docker compose version &> /dev/null; then
        COMPOSE_VERSION=$(docker compose version --short)
        print_success "Docker Compose is installed (version: $COMPOSE_VERSION)"
        return 0
    elif command -v docker-compose &> /dev/null; then
        COMPOSE_VERSION=$(docker-compose --version | awk '{print $3}' | sed 's/,//')
        print_success "Docker Compose (standalone) is installed (version: $COMPOSE_VERSION)"
        return 0
    else
        print_error "Docker Compose is not installed"
        return 1
    fi
}

# Check if docker-compose.yml exists
check_docker_compose_file() {
    print_section "Checking Docker Compose Configuration"

    if [ -f "docker-compose.yml" ]; then
        print_success "docker-compose.yml file exists"
        return 0
    else
        print_error "docker-compose.yml file not found in current directory"
        return 1
    fi
}

# Check individual container status
check_container_status() {
    local container_name=$1
    local service_name=$2

    print_section "Checking $service_name Container"

    # Check if container exists and is running
    if docker compose ps -q "$service_name" &> /dev/null; then
        CONTAINER_STATUS=$(docker compose ps -q "$service_name" | xargs docker inspect --format='{{.State.Status}}' 2>/dev/null || echo "unknown")

        if [ "$CONTAINER_STATUS" = "running" ]; then
            print_success "$service_name container is running"

            # Check container health if health check is defined
            HEALTH_STATUS=$(docker compose ps -q "$service_name" | xargs docker inspect --format='{{.State.Health.Status}}' 2>/dev/null || echo "none")

            if [ "$HEALTH_STATUS" = "healthy" ]; then
                print_success "$service_name container health check passed"
            elif [ "$HEALTH_STATUS" = "starting" ]; then
                print_warning "$service_name container is still starting up"
            elif [ "$HEALTH_STATUS" = "unhealthy" ]; then
                print_error "$service_name container health check failed"
                return 1
            else
                print_info "$service_name container has no health check defined"
            fi

            return 0
        else
            print_error "$service_name container is not running (status: $CONTAINER_STATUS)"
            return 1
        fi
    else
        print_error "$service_name container does not exist"
        return 1
    fi
}

# Check MySQL connectivity
check_mysql() {
    print_section "Checking MySQL Connectivity"

    if docker compose exec -T mysql mysqladmin ping -h localhost --silent &> /dev/null; then
        print_success "MySQL is responding to ping"

        # Check database exists
        if docker compose exec -T mysql mysql -ularavel -psecret -e "USE laravel;" &> /dev/null; then
            print_success "Laravel database exists and is accessible"
        else
            print_warning "Laravel database exists but may not be fully initialized"
        fi

        # Check table count
        TABLE_COUNT=$(docker compose exec -T mysql mysql -ularavel -psecret -N -B -e "USE laravel; SHOW TABLES;" 2>/dev/null | wc -l)
        if [ "$TABLE_COUNT" -gt 0 ]; then
            print_success "Laravel database has $TABLE_COUNT tables"
        else
            print_warning "Laravel database has no tables (migrations may not have been run)"
        fi

        return 0
    else
        print_error "MySQL is not responding"
        return 1
    fi
}

# Check Redis connectivity
check_redis() {
    print_section "Checking Redis Connectivity"

    if docker compose exec -T redis redis-cli ping &> /dev/null; then
        print_success "Redis is responding to ping"

        # Check Redis info
        REDIS_VERSION=$(docker compose exec -T redis redis-cli INFO server | grep redis_version | awk -F: '{print $2}' | tr -d '\r')
        print_success "Redis version: $REDIS_VERSION"

        # Check memory usage
        REDIS_MEMORY=$(docker compose exec -T redis redis-cli INFO memory | grep used_memory_human | awk -F: '{print $2}' | tr -d '\r')
        print_info "Redis memory usage: $REDIS_MEMORY"

        return 0
    else
        print_error "Redis is not responding"
        return 1
    fi
}

# Check Laravel API health
check_laravel_api() {
    print_section "Checking Laravel API"

    # Check if API container is running
    if ! check_container_status "laravel-api" "api" &> /dev/null; then
        return 1
    fi

    # Check if API is responding on port 8000
    if curl -s -f http://localhost:8000 &> /dev/null; then
        print_success "Laravel API is responding on port 8000"
    else
        print_warning "Laravel API may not be fully ready (HTTP check failed)"
    fi

    # Check Laravel configuration cache
    if docker compose exec -T api php -r "echo 'OK';" &> /dev/null; then
        print_success "Laravel PHP is working correctly"
    else
        print_error "Laravel PHP is not working correctly"
        return 1
    fi

    # Check if storage is writable
    if docker compose exec -T api php -r "file_put_contents('/var/www/html/apps/api/storage/test.txt', 'test');" &> /dev/null; then
        docker compose exec -T api rm -f /var/www/html/apps/api/storage/test.txt &> /dev/null
        print_success "Laravel storage directory is writable"
    else
        print_warning "Laravel storage directory may not be writable"
    fi

    return 0
}

# Check Next.js Web health
check_nextjs_web() {
    print_section "Checking Next.js Web"

    # Check if web container is running
    if ! check_container_status "laravel-web" "web" &> /dev/null; then
        return 1
    fi

    # Check if web is responding on port 3000
    if curl -s -f http://localhost:3000 &> /dev/null; then
        print_success "Next.js Web is responding on port 3000"
    else
        print_warning "Next.js Web may not be fully ready (HTTP check failed)"
    fi

    return 0
}

# Check system resources
check_system_resources() {
    print_section "Checking System Resources"

    # Check Docker disk usage
    DOCKER_DISK=$(docker system df --format "{{.Size}}" | tail -n 1)
    print_info "Docker disk usage: $DOCKER_DISK"

    # Check available disk space
    if command -v df &> /dev/null; then
        DISK_USAGE=$(df . | awk 'NR==2 {print $5}' | sed 's/%//')
        if [ "$DISK_USAGE" -lt 80 ]; then
            print_success "Disk usage is healthy (${DISK_USAGE}%)"
        elif [ "$DISK_USAGE" -lt 90 ]; then
            print_warning "Disk usage is high (${DISK_USAGE}%)"
        else
            print_error "Disk usage is critical (${DISK_USAGE}%)"
        fi
    fi

    # Check Docker memory usage
    if command -v docker &> /dev/null; then
        DOCKER_MEM=$(docker stats --no-stream --format "table {{.MemUsage}}" | tail -n +2 | awk '{sum+=$2} END {print sum}')
        print_info "Total Docker memory usage: ${DOCKER_MEM}B"
    fi
}

# Check container logs for errors
check_logs_for_errors() {
    print_section "Checking Container Logs for Recent Errors"

    local services=("api" "web" "mysql" "redis" "queue")
    local error_found=false

    for service in "${services[@]}"; do
        if docker compose ps -q "$service" &> /dev/null; then
            # Check last 50 lines for common error patterns
            ERRORS=$(docker compose logs --tail=50 "$service" 2>&1 | grep -iE "error|fatal|exception|failed" || true)

            if [ -n "$ERRORS" ]; then
                print_warning "Recent errors found in $service logs:"
                echo "$ERRORS" | head -n 3
                error_found=true
            else
                print_success "No recent errors found in $service logs"
            fi
        fi
    done

    if [ "$error_found" = false ]; then
        return 0
    else
        return 1
    fi
}

# Check port accessibility
check_ports() {
    print_section "Checking Port Accessibility"

    local ports=(
        "3306:MySQL"
        "6379:Redis"
        "8000:API"
        "3000:Web"
        "8080:PHPMyAdmin"
    )

    for port_info in "${ports[@]}"; do
        IFS=':' read -r port service <<< "$port_info"

        if command -v netstat &> /dev/null; then
            if netstat -an 2>/dev/null | grep -q ":$port.*LISTEN"; then
                print_success "Port $port ($service) is listening"
            else
                print_warning "Port $port ($service) is not listening (service may not be running)"
            fi
        elif command -v ss &> /dev/null; then
            if ss -an 2>/dev/null | grep -q ":$port.*LISTEN"; then
                print_success "Port $port ($service) is listening"
            else
                print_warning "Port $port ($service) is not listening (service may not be running)"
            fi
        else
            print_info "Cannot check port $port (netstat/ss not available)"
        fi
    done
}

# Check queue worker
check_queue_worker() {
    print_section "Checking Queue Worker"

    if docker compose ps -q queue &> /dev/null; then
        if check_container_status "laravel-queue" "queue" &> /dev/null; then
            # Check if queue worker is processing jobs
            QUEUE_LOGS=$(docker compose logs --tail=20 queue 2>&1)

            if echo "$QUEUE_LOGS" | grep -q "Processing\|Processed"; then
                print_success "Queue worker is processing jobs"
            else
                print_warning "Queue worker may be idle (no recent job processing logs)"
            fi

            return 0
        else
            return 1
        fi
    else
        print_warning "Queue worker container does not exist"
        return 0
    fi
}

# Display summary
print_summary() {
    print_section "Health Check Summary"

    echo -e "Total Checks:  ${BLUE}$TOTAL_CHECKS${NC}"
    echo -e "${GREEN}Passed:  $PASSED_CHECKS${NC}"
    echo -e "${YELLOW}Warnings: $WARNING_CHECKS${NC}"
    echo -e "${RED}Failed:  $FAILED_CHECKS${NC}"
    echo ""

    if [ $FAILED_CHECKS -eq 0 ]; then
        echo -e "${GREEN}═══════════════════════════════════════════════════════════${NC}"
        echo -e "${GREEN}   All critical services are healthy! 🎉                        ${NC}"
        echo -e "${GREEN}═══════════════════════════════════════════════════════════${NC}"
        echo ""
        return 0
    else
        echo -e "${RED}═══════════════════════════════════════════════════════════${NC}"
        echo -e "${RED}   Some services have issues. Please review the errors above.   ${NC}"
        echo -e "${RED}═══════════════════════════════════════════════════════════${NC}"
        echo ""
        return 1
    fi
}

# Main health check function
run_health_checks() {
    print_banner

    # Basic checks
    check_docker_installation || exit 1
    check_docker_daemon || exit 1
    check_docker_compose || exit 1
    check_docker_compose_file || exit 1

    # Container status checks
    check_container_status "laravel-mysql" "mysql"
    check_container_status "laravel-redis" "redis"
    check_container_status "laravel-api" "api"
    check_container_status "laravel-web" "web"
    check_container_status "laravel-queue" "queue"

    # Service connectivity checks
    check_mysql
    check_redis
    check_laravel_api
    check_nextjs_web

    # Additional checks
    check_queue_worker
    check_ports
    check_system_resources
    check_logs_for_errors

    # Print summary
    print_summary
}

# Run health checks
run_health_checks

exit $?
