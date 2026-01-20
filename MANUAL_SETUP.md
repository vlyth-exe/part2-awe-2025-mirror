# Manual Setup Guide for Windows

If the automated `docker-setup.bat` script doesn't work, follow these steps manually.

## Prerequisites

- Docker Desktop must be installed and running
- PowerShell or Command Prompt

## Step-by-Step Setup

### 1. Copy Environment File

```powershell
Copy .env.docker .env
```

### 2. Generate Laravel Application Key

```powershell
docker compose run --rm api php artisan key:generate
```

If this fails, try:

```powershell
docker-compose run --rm api php artisan key:generate
```

### 3. Build Docker Images

```powershell
docker compose build
```

Or if that doesn't work:

```powershell
docker-compose build
```

**Note:** This may take several minutes on the first run.

### 4. Start Docker Containers

```powershell
docker compose up -d
```

Or:

```powershell
docker-compose up -d
```

### 5. Wait for Services to Initialize

Wait about 30-60 seconds for MySQL and Redis to fully initialize. You can check the status with:

```powershell
docker compose ps
```

### 6. Run Database Migrations

```powershell
docker compose exec api php artisan migrate:fresh --seed
```

Or:

```powershell
docker-compose exec api php artisan migrate:fresh --seed
```

### 7. Verify Setup

Check that all containers are running:

```powershell
docker compose ps
```

You should see these services as "running":
- mysql
- redis
- api
- web
- queue
- phpmyadmin

## Access Your Applications

Once everything is running, open your browser and visit:

- **Laravel API**: http://localhost:8000
- **Next.js Web**: http://localhost:3000
- **PHPMyAdmin**: http://localhost:8080

### PHPMyAdmin Login

- Host: `mysql`
- Username: `laravel`
- Password: `secret`

## Common Commands

### View Logs

```powershell
docker compose logs -f
```

### View logs for a specific service

```powershell
docker compose logs -f api
```

### Stop All Containers

```powershell
docker compose down
```

### Restart Containers

```powershell
docker compose restart
```

### Access Laravel Container Shell

```powershell
docker compose exec api bash
```

### Access Next.js Container Shell

```powershell
docker compose exec web sh
```

### Access MySQL Shell

```powershell
docker compose exec mysql mysql -ularavel -psecret
```

## Troubleshooting

### "docker compose" command not found

Use `docker-compose` (with hyphen) instead of `docker compose` (with space).

### Port Already in Use

If you see port conflicts, you can change ports in your `.env` file:

```env
API_PORT=9000
WEB_PORT=3001
```

Then restart containers:

```powershell
docker compose down
docker compose up -d
```

### Database Connection Errors

1. Wait longer for MySQL to initialize (can take 1-2 minutes on first run)
2. Check MySQL logs:

```powershell
docker compose logs mysql
```

3. Verify MySQL is running:

```powershell
docker compose exec mysql mysqladmin ping -h localhost
```

### Container Won't Start

1. Check container status:

```powershell
docker compose ps
```

2. View container logs:

```powershell
docker compose logs <service-name>
```

3. Remove all containers and start fresh:

```powershell
docker compose down -v
docker compose up -d --build
```

### Out of Disk Space

Clean up Docker:

```powershell
docker system prune -a
```

**Warning:** This will remove all unused containers, networks, and images.

### Permission Issues

If you encounter permission errors with storage directories, you can fix them from within the API container:

```powershell
docker compose exec api chown -R www-data:www-data storage
docker compose exec api chmod -R 775 storage
```

## Makefile Commands (Optional)

If you have Make installed on Windows (via WSL or other tools), you can use these commands:

```powershell
make help              # Show all available commands
make up                # Start containers
make down              # Stop containers
make logs              # View logs
make test              # Run Laravel tests
make shell-api         # Access API container
make shell-web         # Access Web container
```

## Production Deployment

For production deployment, use the production compose file:

```powershell
docker compose -f docker-compose.production.yml up -d
```

Make sure to update your `.env` file with production settings before deploying.

## Getting Help

If you encounter issues not covered here:

1. Check the [DOCKER_README.md](DOCKER_README.md) for detailed documentation
2. Run the health check script:

```powershell
# You may need to run this in Git Bash or WSL
./docker-health-check.sh
```

3. Review container logs:

```powershell
docker compose logs
```

4. Check Docker Desktop is running properly
5. Ensure no firewall or antivirus software is blocking Docker

## Next Steps

After successful setup:

1. Visit http://localhost:3000 to see your Next.js application
2. Visit http://localhost:8000 to see your Laravel API
3. Start developing - changes will be reflected automatically (hot reload enabled)
4. Run tests with `docker compose exec api php artisan test`

## Reset Everything

If you need to completely reset your environment:

```powershell
# Stop and remove all containers and volumes
docker compose down -v

# Remove Docker images (optional)
docker rmi $(docker images -q)

# Rebuild and start fresh
docker compose up -d --build

# Run migrations
docker compose exec api php artisan migrate:fresh --seed
```

**Warning:** This will delete all data in your database!