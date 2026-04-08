# Deployment Guide

Complete guide for deploying the Vehana AI Agent Dashboard to production.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Setup](#environment-setup)
3. [Build Process](#build-process)
4. [Deployment Platforms](#deployment-platforms)
5. [Docker Deployment](#docker-deployment)
6. [Monitoring & Logging](#monitoring--logging)
7. [Troubleshooting](#troubleshooting)

## Pre-Deployment Checklist

Before deploying to production:

- [ ] All tests passing (`npm run test`)
- [ ] No TypeScript errors (`npm run type-check`)
- [ ] ESLint clean (`npm run lint`)
- [ ] Environment variables configured
- [ ] API endpoints verified
- [ ] Analytics configured
- [ ] Error tracking setup
- [ ] Security headers added
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Database backups in place
- [ ] SSL certificates valid
- [ ] Performance tested
- [ ] Accessibility audit passed
- [ ] Security audit completed

## Environment Setup

### Production Environment Variables

Create `.env.production`:

```env
VITE_API_BASE_URL=https://api.vehana.ai/v1
VITE_APP_NAME=Vehana AI Agent Dashboard
VITE_ENVIRONMENT=production
VITE_SENTRY_DSN=https://xxx@sentry.io/xxx
VITE_ANALYTICS_ID=UA-xxx-x
```

### Secrets Management

Use platform-specific secret management:

**Vercel**:
```bash
vercel env add VITE_API_BASE_URL
vercel env add VITE_SENTRY_DSN
```

**Netlify**:
Set in Build & Deploy → Environment

**AWS**:
Use AWS Secrets Manager or Parameter Store

## Build Process

### Local Build

```bash
# Install dependencies
npm install

# Run type checking
npm run type-check

# Run linting
npm run lint

# Run tests
npm run test

# Build for production
npm run build

# Preview build
npm run preview
```

### Build Output

```
dist/
├── index.html
├── assets/
│   ├── index-xxx.js    (main bundle)
│   ├── index-xxx.css   (main styles)
│   └── vendor-xxx.js   (dependencies)
└── ...
```

### Build Optimization

```bash
# Analyze bundle
npm run build -- --analyze

# Check size
du -sh dist/
```

## Deployment Platforms

### Vercel (Recommended)

Easiest deployment solution:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables
vercel env add VITE_API_BASE_URL <value>

# Deploy to production
vercel --prod
```

**Vercel Config** (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "env": {
    "VITE_API_BASE_URL": "@api_base_url",
    "VITE_ENVIRONMENT": "production"
  }
}
```

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Connect site
netlify connect

# Deploy
netlify deploy --prod
```

**Netlify Config** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  VITE_API_BASE_URL = "https://api.vehana.ai"
```

### AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket --delete

# Invalidate CloudFront
aws cloudfront create-invalidation \
  --distribution-id E1234EXAMPLE \
  --paths "/*"
```

### Self-Hosted (Docker)

See [Docker Deployment](#docker-deployment) section below.

## Docker Deployment

### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json bun.lockb ./
RUN npm install

COPY . .
RUN npm run build

# Runtime stage
FROM node:18-alpine

WORKDIR /app

# Install serve to run the app
RUN npm install -g serve

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      VITE_API_BASE_URL: https://api.vehana.ai
      VITE_ENVIRONMENT: production
    restart: unless-stopped
```

### Build & Run

```bash
# Build image
docker build -t vehana-dashboard:latest .

# Run container
docker run -p 3000:3000 \
  -e VITE_API_BASE_URL=https://api.vehana.ai \
  vehana-dashboard:latest

# Push to registry
docker push your-registry/vehana-dashboard:latest
```

## NGINX Configuration

For self-hosted deployments:

```nginx
server {
    listen 80;
    server_name app.vehana.ai;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name app.vehana.ai;

    # SSL certificates
    ssl_certificate /etc/ssl/certs/cert.pem;
    ssl_certificate_key /etc/ssl/private/key.pem;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json application/javascript;

    root /var/www/vehana-dashboard/dist;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Don't cache HTML
    location /index.html {
        expires 0;
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }
}
```

## Monitoring & Logging

### Error Tracking (Sentry)

```typescript
// src/main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.VITE_ENVIRONMENT,
  tracesSampleRate: 1.0,
});
```

### Analytics

```typescript
// src/main.tsx
import { analytics } from 'your-analytics-library';

analytics.init({
  trackingId: import.meta.env.VITE_ANALYTICS_ID,
});
```

### Performance Monitoring

```typescript
// Measure Core Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

### Server Logs

Monitor application logs:
```bash
# Vercel
vercel logs

# Netlify
netlify logs:functions

# Self-hosted
tail -f /var/log/nginx/access.log
```

## Performance Optimization

### CDN Configuration

Enable caching for static assets:

```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 30d;
    add_header Cache-Control "public, immutable";
}
```

### Image Optimization

Use modern image formats:
```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.png" alt="Description">
</picture>
```

### Code Splitting

Analyzed on bundle analysis.

## Scaling

### Horizontal Scaling

For Kubernetes:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: vehana-dashboard
spec:
  replicas: 3
  selector:
    matchLabels:
      app: vehana-dashboard
  template:
    metadata:
      labels:
        app: vehana-dashboard
    spec:
      containers:
      - name: app
        image: vehana-dashboard:latest
        ports:
        - containerPort: 3000
        env:
        - name: VITE_API_BASE_URL
          value: https://api.vehana.ai
```

### Load Balancing

Configure load balancer for multiple instances:
```nginx
upstream app_backend {
    server app1:3000;
    server app2:3000;
    server app3:3000;
}

server {
    server_name app.vehana.ai;
    location / {
        proxy_pass http://app_backend;
    }
}
```

## Troubleshooting

### Build Fails

**Error**: `npm ERR! code ENOVERSION`
```bash
# Update Node.js
nvm install --latest-npm
npm install
```

**Error**: `TypeScript errors in build`
```bash
# Fix type errors
npm run type-check
# Review and fix errors
```

### Deployment Failures

**Check logs**:
```bash
# Vercel
vercel logs

# Docker
docker logs container-name

# NGINX
tail -f /var/log/nginx/error.log
```

### Performance Issues

**Too slow**:
- Enable gzip compression
- Optimize images
- Use CDN
- Reduce bundle size
- Optimize API endpoints

**High memory**:
- Analyze bundle
- Remove unused dependencies
- Implement code splitting

### Blank Page

1. Check browser console for errors
2. Verify API endpoint configuration
3. Check CORS headers
4. Verify environment variables
5. Check build output files

---

**Questions?** Contact devops@vehana.ai
