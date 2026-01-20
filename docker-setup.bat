@echo off
REM Docker Setup Script for Laravel-Next.js Monorepo
REM Simple version without argument parsing

echo.
echo ============================================================
echo   Laravel-Next.js Docker Setup Script v1.0.0
echo ============================================================
echo.

REM Check Docker installation
echo Checking Docker Installation...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker is not installed. Please install Docker Desktop.
    goto :eof
)
echo SUCCESS: Docker is installed

REM Check Docker daemon
docker info >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker daemon is not running. Please start Docker Desktop.
    goto :eof
)
echo SUCCESS: Docker daemon is running

REM Check Docker Compose
docker compose version >nul 2>&1
if errorlevel 1 (
    docker-compose --version >nul 2>&1
    if errorlevel 1 (
        echo ERROR: Docker Compose is not installed.
        goto :eof
    )
    echo SUCCESS: Docker Compose is installed (using docker-compose)
    set COMPOSE_CMD=docker-compose
) else (
    echo SUCCESS: Docker Compose v2 is installed
    set COMPOSE_CMD=docker compose
)

REM Setup environment
echo.
echo Setting Up Environment Files...
if not exist .env (
    if exist .env.docker (
        copy .env.docker .env >nul
        echo SUCCESS: Created .env file
    ) else (
        echo ERROR: .env.docker file not found
        goto :eof
    )
) else (
    echo INFO: .env file already exists
)

REM Create directories
echo Creating directories...
if not exist backups mkdir backups
if not exist apps\api\storage\logs mkdir apps\api\storage\logs
if not exist apps\api\storage\framework\cache mkdir apps\api\storage\framework\cache
if not exist apps\api\storage\framework\sessions mkdir apps\api\storage\framework\sessions
if not exist apps\api\storage\framework\views mkdir apps\api\storage\framework\views
echo SUCCESS: Directories created

REM Build images
echo.
echo Building Docker Images...
echo This may take several minutes on first run...
%COMPOSE_CMD% build
if errorlevel 1 (
    echo ERROR: Failed to build Docker images
    goto :eof
)
echo SUCCESS: Docker images built

REM Start containers
echo.
echo Starting Docker Containers...
%COMPOSE_CMD% up -d
if errorlevel 1 (
    echo ERROR: Failed to start containers
    goto :eof
)
echo SUCCESS: Containers started

REM Wait for MySQL
echo.
echo Waiting for MySQL to be ready...
set /a count=0
:wait_mysql_loop
%COMPOSE_CMD% exec -T mysql mysqladmin ping -h localhost --silent >nul 2>&1
if errorlevel 1 (
    set /a count=%count%+1
    if %count% gtr 30 (
        echo ERROR: MySQL did not start in time
        goto :eof
    )
    echo | set /p="."
    timeout /t 2 /nobreak >nul
    goto wait_mysql_loop
)
echo.
echo SUCCESS: MySQL is ready

REM Wait for Redis
echo Waiting for Redis to be ready...
set /a count=0
:wait_redis_loop
%COMPOSE_CMD% exec -T redis redis-cli ping >nul 2>&1
if errorlevel 1 (
    set /a count=%count%+1
    if %count% gtr 30 (
        echo ERROR: Redis did not start in time
        goto :eof
    )
    echo | set /p="."
    timeout /t 2 /nobreak >nul
    goto wait_redis_loop
)
echo.
echo SUCCESS: Redis is ready

REM Generate app key
echo.
echo Generating Laravel Application Key...
findstr /C:"APP_KEY=base64:" .env >nul 2>&1
if errorlevel 1 (
    %COMPOSE_CMD% run --rm api php artisan key:generate
    echo SUCCESS: Application key generated
) else (
    echo INFO: Application key already exists
)

REM Run migrations
echo.
echo Run database migrations? (y/n)
set /p RUN_MIGRATIONS=
if /i "%RUN_MIGRATIONS%"=="y" (
    %COMPOSE_CMD% exec api php artisan migrate:fresh --seed
    if errorlevel 1 (
        echo ERROR: Failed to run migrations
        goto :eof
    )
    echo SUCCESS: Migrations completed
) else (
    echo INFO: Skipping migrations
)

REM Show status
echo.
echo Service Status:
%COMPOSE_CMD% ps

REM Health checks
echo.
echo Health Checks:
curl -s -f http://localhost:8000 >nul 2>&1
if errorlevel 1 (
    echo WARNING: API may not be ready yet
) else (
    echo SUCCESS: API is responding
)

curl -s -f http://localhost:3000 >nul 2>&1
if errorlevel 1 (
    echo WARNING: Web may not be ready yet
) else (
    echo SUCCESS: Web is responding
)

REM Access info
echo.
echo ============================================================
echo Your application is now ready!
echo ============================================================
echo.
echo Access URLs:
echo   Laravel API:    http://localhost:8000
echo   Next.js Web:    http://localhost:3000
echo   PHPMyAdmin:     http://localhost:8080
echo.
echo PHPMyAdmin Credentials:
echo   Host: mysql
echo   Username: laravel
echo   Password: secret
echo.
echo Useful Commands:
echo   %COMPOSE_CMD% logs -f          View logs
echo   %COMPOSE_CMD% stop             Stop containers
echo   %COMPOSE_CMD% restart          Restart containers
echo   %COMPOSE_CMD% exec api bash    Access API shell
echo   %COMPOSE_CMD% exec web sh      Access Web shell
echo.

echo Setup completed successfully!
