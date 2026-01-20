@echo off
echo ============================================================
echo   Simple Docker Setup for Laravel-Next.js
echo ============================================================
echo.

echo Step 1: Setting up environment...
if exist .env.docker (
    copy .env.docker .env
    echo Done.
) else (
    echo ERROR: .env.docker not found!
    exit /b 1
)

echo.
echo Step 2: Generating Laravel key...
docker compose run --rm api php artisan key:generate
if errorlevel 1 (
    echo Trying with docker-compose...
    docker-compose run --rm api php artisan key:generate
)

echo.
echo Step 3: Building Docker images...
echo This will take several minutes...
docker compose build

echo.
echo Step 4: Starting containers...
docker compose up -d

echo.
echo Waiting 30 seconds for services to start...
timeout /t 30 /nobreak

echo.
echo Step 5: Running database migrations...
docker compose exec api php artisan migrate:fresh --seed

echo.
echo ============================================================
echo   Setup Complete!
echo ============================================================
echo.
echo Access your apps:
echo   API:    http://localhost:8000
echo   Web:    http://localhost:3000
echo   Admin:  http://localhost:8080
echo.
echo To check status: docker compose ps
echo To view logs:   docker compose logs -f
echo To stop:        docker compose down
echo.
