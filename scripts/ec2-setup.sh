#!/bin/bash
# Run this ONCE on your EC2 instance to prepare it for deployments.
# Tested on Ubuntu 22.04 / Amazon Linux 2023.

set -e

echo "=== Installing Node.js 20 ==="
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

echo "=== Installing PM2 ==="
sudo npm install -g pm2
pm2 startup systemd -u $USER --hp $HOME
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u $USER --hp $HOME

echo "=== Installing Nginx ==="
sudo apt-get install -y nginx

echo "=== Cloning the repository ==="
# Replace with your actual GitHub repo URL
REPO_URL="https://github.com/YOUR_USERNAME/monitoring-automation.git"
sudo mkdir -p /var/www/monitoring-automation
sudo chown $USER:$USER /var/www/monitoring-automation
git clone $REPO_URL /var/www/monitoring-automation

echo "=== Building the app ==="
cd /var/www/monitoring-automation
npm ci
npm run build

echo "=== Starting the app with PM2 ==="
pm2 start npm --name "monitoring-automation" -- start
pm2 save

echo "=== Configuring Nginx ==="
sudo tee /etc/nginx/sites-available/monitoring-automation > /dev/null <<'NGINX'
server {
    listen 80;
    server_name monitoringandautomationsolution.site www.monitoringandautomationsolution.site;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
NGINX

sudo ln -sf /etc/nginx/sites-available/monitoring-automation /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

echo "=== Done! ==="
echo "Next steps:"
echo "  1. Point your domain DNS A record to this EC2 public IP"
echo "  2. Run: sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx -d monitoringandautomationsolution.site -d www.monitoringandautomationsolution.site"
echo "  3. Add GitHub secrets: EC2_HOST, EC2_USER, EC2_SSH_KEY"
