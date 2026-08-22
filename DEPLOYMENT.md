# 🚀 MediCare360 Deployment Guide

## 📋 Prerequisites

- Node.js 18+ and npm
- MongoDB 5+ (local or Atlas)
- SSL certificate for HTTPS (recommended)
- Domain name configured

## 🔧 Environment Configuration

### Backend (.env)

Create `backend/.env` with production values:

```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb://localhost:27017/medicare360
JWT_SECRET=your_strong_random_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=https://yourdomain.com
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
SMTP_HOST=smtp.your-email-provider.com
SMTP_PORT=587
SMTP_USER=your_email@domain.com
SMTP_PASS=your_email_password
EMAIL_FROM=MediCare360 <noreply@medicare360.com>
```

### Frontend (.env)

Create `frontend/.env` with production API URL:

```env
VITE_API_URL=https://api.yourdomain.com/api
```

## 🛠️ Installation & Build

```bash
# Install root dependencies
npm install

# Install all dependencies
npm run install-all

# Build frontend for production
npm run build
```

## ▶️ Running in Production

### Option 1: Direct Node.js

```bash
# Start backend (serves both API and frontend)
npm run start:prod
```

### Option 2: PM2 (Recommended for production)

```bash
# Install PM2 globally
npm install -g pm2

# Start backend with PM2
cd backend
pm2 start server.js --name "medicare360-api"

# Save PM2 config
pm2 save
pm2 startup
```

### Option 3: Docker

```bash
# Build and start with docker-compose
docker-compose up -d

# Stop
docker-compose down
```

## 🔒 Security Checklist

- [ ] Change `JWT_SECRET` to a strong random string (32+ characters)
- [ ] Use MongoDB Atlas or secured MongoDB instance
- [ ] Enable HTTPS with SSL certificate
- [ ] Set `NODE_ENV=production`
- [ ] Configure `CLIENT_URL` to your production domain
- [ ] Set up Stripe webhooks for payment confirmations
- [ ] Configure SMTP for real email notifications
- [ ] Enable MongoDB authentication
- [ ] Use environment variables (never commit .env files)
- [ ] Set up rate limiting (already configured in server.js)
- [ ] Enable CORS for specific origins only

## 📦 Deployment Options

### VPS (DigitalOcean, AWS EC2, etc.)

1. Clone repository
2. Install dependencies: `npm run install-all`
3. Build frontend: `npm run build`
4. Configure environment variables
5. Start with PM2: `pm2 start backend/server.js --name medicare360`
6. Set up Nginx reverse proxy
7. Configure SSL with Let's Encrypt

### Docker

```bash
# Build image
docker build -t medicare360 .

# Run container
docker run -p 5000:5000 --env-file backend/.env.production medicare360
```

### Platform Services (Render, Railway, Vercel)

- **Backend**: Deploy `backend/` folder as Node.js service
- **Frontend**: Deploy `frontend/dist/` as static site
- **Database**: Use MongoDB Atlas
- **Environment**: Set all variables in platform dashboard

## 🔍 Monitoring

- Health check endpoint: `GET /api/health`
- Application logs via PM2 or platform logs
- MongoDB Atlas monitoring for database

## 📝 Notes

- The app uses in-memory MongoDB if no MongoDB is available (development only)
- In production, always use a persistent MongoDB instance
- File uploads are stored in `backend/uploads/` directory
- Stripe webhooks should be configured in Stripe dashboard pointing to `/api/payments/webhook`
