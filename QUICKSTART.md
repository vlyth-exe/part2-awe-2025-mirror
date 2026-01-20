# Quick Start Guide

Get your Laravel-Next.js monorepo running in minutes with Docker!

## Prerequisites

- Docker Desktop installed (https://www.docker.com/products/docker-desktop)
- Git installed

## 🚀 One-Command Setup (Recommended)

### Windows
```bash
docker-setup.bat
```

### Linux/macOS
```bash
chmod +x docker-setup.sh
./docker-setup.sh
```

This script will:
- ✓ Check Docker installation
- ✓ Set up environment files
- ✓ Build Docker images
- ✓ Start all containers
- ✓ Run database migrations and seeders

## 🛠️ Manual Setup (5 steps)

### 1. Copy Environment File
```bash
cp .env.docker .env
```

### 2. Generate Laravel Application Key
```bash
docker compose run --rm api php artisan key:generate
```

### 3. Build and Start Containers
```bash
docker compose up -d --build
```

### 4. Run Migrations and Seeders
```bash
docker compose exec api php artisan migrate:fresh --seed
```

### 5. Access Your Application

Open your browser and visit:

| Service | URL | Description |
|---------|-----|-------------|
| **Laravel API** | http://localhost:8000 | Backend API |
| **Next.js Web** | http://localhost:3000 | Frontend App |
| **PHPMyAdmin** | http://localhost:8080 | Database Admin |

**PHPMyAdmin Login:**
- Host: `mysql`
- Username: `laravel`
- Password: `secret`

## 📋 Using the Makefile (Optional)

The project includes a Makefile for convenient commands:

```bash
make help              # Show all available commands
make init              # One-command setup (copy env, build, start, migrate, seed)
make up                # Start containers
make down              # Stop containers
make logs              # View logs
make test              # Run Laravel tests
make shell-api         # Access Laravel container
make shell-web         # Access Next.js container
```

## 🔧 Common Commands

### Container Management
```bash
docker compose up -d           # Start containers
docker compose down            # Stop containers
docker compose restart         # Restart containers
docker compose ps              # View container status
docker compose logs -f          # View logs (follow mode)
```

### Database Operations
```bash
docker compose exec api php artisan migrate          # Run migrations
docker compose exec api php artisan migrate:fresh    # Fresh migrations
docker compose exec api php artisan db:seed          # Run seeders
```

### Shell Access
```bash
docker compose exec api bash     # Access Laravel API shell
docker compose exec web sh       # Access Next.js Web shell
```

## 🎯 What's Next?

### Development
- Make changes to your code - hot reload is enabled
- View logs with `make logs` or `docker compose logs -f`
- Access application shell with `make shell-api` or `make shell-web`

### Testing
```bash
make test    # Run Laravel tests
```

### Stop When Done
```bash
docker compose down
```

## 🐛 Troubleshooting

### Port Already in Use?
If you see port conflicts, change the ports in your `.env` file:
```env
API_PORT=9000      # Change API to port 9000
WEB_PORT=3001      # Change Web to port 3001
```

Then restart:
```bash
docker compose restart
```

### Database Connection Issues?
1. Check MySQL is running: `docker compose ps mysql`
2. Wait a few seconds - MySQL needs time to initialize
3. Check logs: `docker compose logs mysql`

### Out of Space?
Clean up Docker:
```bash
docker system prune -a
```

### Need to Reset Everything?
```bash
docker compose down -v    # Stop and remove volumes (deletes all data)
docker compose up -d --build    # Rebuild and start fresh
```

## 📚 More Information

For detailed documentation, see:
- **[DOCKER_README.md](DOCKER_README.md)** - Comprehensive Docker documentation
- **[README.md](README.md)** - Project overview and requirements

## 💡 Tips

1. **First run is slow** - Docker images need to download and build
2. **Hot reload enabled** - Changes reflect automatically
3. **Data persists** - Database data is saved in Docker volumes
4. **Use Makefile** - `make help` shows all convenient commands

## 🆘 Need Help?

1. Check the logs: `docker compose logs -f`
2. Verify Docker Desktop is running
3. Ensure no port conflicts with other applications
4. Check the [DOCKER_README.md](DOCKER_README.md) troubleshooting section

---

**Happy coding! 🎉**