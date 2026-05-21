# Deployment Guide - GridChain

## Prerequisites
- Docker & Docker Compose
- AWS/GCP/Azure account (for cloud deployment)
- Domain name and SSL certificate
- Git configured with SSH keys

## Local Deployment

### Using Docker Compose

1. **Clone and Setup**
```bash
git clone https://github.com/yourusername/gridchain.git
cd gridchain
```

2. **Configure Environment**
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. **Start Services**
```bash
docker-compose up --build
```

4. **Verify Services**
- Frontend: http://localhost:3000
- API: http://localhost:5000
- AI: http://localhost:5001

## Production Deployment

### AWS Deployment

1. **Setup EC2 Instance**
```bash
# Launch Ubuntu 22.04 instance
# Security group: Allow ports 80, 443, 5000, 5001

# SSH into instance
ssh -i key.pem ubuntu@instance-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
```

2. **Setup RDS MongoDB**
```bash
# Create MongoDB Atlas cluster
# Or use AWS DocumentDB
```

3. **Deploy Application**
```bash
git clone https://github.com/yourusername/gridchain.git
cd gridchain
docker-compose up -d
```

### Google Cloud Deployment

1. **Create GCP Project**
```bash
gcloud projects create gridchain-prod
gcloud config set project gridchain-prod
```

2. **Setup Cloud Run**
```bash
gcloud run deploy gridchain-frontend \
  --source ./client \
  --platform managed \
  --region us-central1

gcloud run deploy gridchain-api \
  --source ./server \
  --platform managed \
  --region us-central1
```

3. **Setup Cloud SQL**
```bash
gcloud sql instances create gridchain-db \
  --database-version MONGO_6_0 \
  --region us-central1
```

### Vercel Deployment (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd client
vercel
```

Environment variables:
```
VITE_API_URL=https://api.gridchain.io/api
VITE_SOCKET_URL=https://api.gridchain.io
```

### Heroku Deployment (Backend)

```bash
# Login to Heroku
heroku login

# Create app
heroku create gridchain-api

# Add MongoDB
heroku addons:create mongolab:sandbox

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

## SSL/TLS Setup

### Using Let's Encrypt with Nginx

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d gridchain.io

# Configure Nginx
sudo nano /etc/nginx/sites-available/gridchain

# Restart Nginx
sudo systemctl restart nginx
```

Nginx config:
```nginx
server {
    listen 443 ssl;
    server_name gridchain.io;

    ssl_certificate /etc/letsencrypt/live/gridchain.io/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/gridchain.io/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
    }

    location /api {
        proxy_pass http://localhost:5000;
    }
}
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy GridChain

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Build
        run: docker-compose build
      
      - name: Test
        run: docker-compose run backend npm test
      
      - name: Push to Registry
        run: |
          docker tag gridchain-backend ${{ secrets.DOCKER_REGISTRY }}/gridchain-backend
          docker push ${{ secrets.DOCKER_REGISTRY }}/gridchain-backend
      
      - name: Deploy to AWS
        run: aws deploy create-deployment ...
```

## Database Migration

### MongoDB Migration

```bash
# Backup
mongodump --uri "mongodb://user:pass@host/gridchain" --out ./backup

# Restore
mongorestore --uri "mongodb://new-host/gridchain" ./backup
```

## Monitoring & Logging

### Setup ELK Stack

```bash
# Docker Compose with ELK
docker-compose -f docker-compose.elk.yml up
```

### Monitor with Prometheus

```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'gridchain-api'
    static_configs:
      - targets: ['localhost:5000']
```

## Backup & Recovery

### Automated Backups

```bash
#!/bin/bash
# backup.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/gridchain_$DATE"

mkdir -p $BACKUP_DIR

# Backup MongoDB
mongodump --uri "$MONGODB_URI" --out $BACKUP_DIR/db

# Backup uploaded files
cp -r /app/uploads $BACKUP_DIR/

# Upload to S3
aws s3 cp $BACKUP_DIR s3://gridchain-backups/ --recursive

# Keep only last 30 days
find /backups -name "gridchain_*" -mtime +30 -exec rm -rf {} \;
```

Schedule with cron:
```
0 2 * * * /home/ubuntu/backup.sh
```

## Security Hardening

### Firewall Configuration

```bash
# Allow only necessary ports
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 22/tcp
sudo ufw deny 5000
sudo ufw deny 5001
```

### Environment Variables

```bash
# Use secrets manager
aws secretsmanager create-secret --name gridchain/prod/env --secret-string file://env.json
```

## Performance Optimization

### Enable Caching

```nginx
# Nginx caching config
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=gridchain:10m;

location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    proxy_cache gridchain;
    proxy_cache_valid 200 30d;
}
```

### CDN Setup

```bash
# CloudFlare setup
# Add CNAME to DNS pointing to gridchain.io
```

## Troubleshooting

### Container Issues

```bash
# View logs
docker logs gridchain-backend

# Rebuild
docker-compose down
docker-compose up --build

# Check status
docker-compose ps
```

### Database Connection Issues

```bash
# Test connection
mongo mongodb://user:pass@host/gridchain

# Check indexes
db.users.getIndexes()
```

### API Performance

```bash
# Monitor with top
docker stats gridchain-backend

# Check response times
curl -w "@curl-format.txt" -o /dev/null https://api.gridchain.io/health
```

## Scaling

### Horizontal Scaling

```bash
# Scale backend service
docker-compose up --scale backend=3

# Setup load balancer
# Add HAProxy or Nginx upstream
```

### Database Optimization

```javascript
// Create indexes
db.auctions.createIndex({ status: 1, endTime: -1 })
db.transactions.createIndex({ from: 1, to: 1 })
```

## Disaster Recovery

### Restore from Backup

```bash
# Download from S3
aws s3 cp s3://gridchain-backups/latest /backups/restore

# Restore MongoDB
mongorestore --uri "$MONGODB_URI" /backups/restore/db
```

## Health Checks

```bash
curl http://localhost:5000/api/health
curl http://localhost:3000/
curl http://localhost:5001/api/health
```

Expected responses:
```json
{
  "status": "healthy",
  "timestamp": "2024-06-01T10:00:00Z"
}
```

---

For more support, visit: https://docs.gridchain.io
