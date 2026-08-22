FROM node:20-alpine AS builder

WORKDIR /app

# Install all dependencies
COPY backend/package*.json ./
RUN npm ci

# Copy backend source
COPY backend/ ./

# Copy frontend and build
COPY frontend/ ./frontend/
WORKDIR /app/frontend
RUN npm ci && npm run build
WORKDIR /app

# Production image
FROM node:20-alpine

WORKDIR /app

# Copy backend dependencies
COPY --from=builder /app/backend/package*.json ./
RUN npm ci --only=production

# Copy backend source
COPY --from=builder /app/backend/ ./

# Copy frontend build
COPY --from=builder /app/frontend/dist/ ./dist/

# Create uploads directory
RUN mkdir -p uploads

# Expose port
EXPOSE 5000

# Health check using Node
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/api/health', (r) => { process.exit(r.statusCode === 200 ? 0 : 1) })"

# Start application
CMD ["node", "server.js"]
