# ─── Stage 1: Build React App ──────────────────────────────────
FROM node:20-alpine AS builder
 
WORKDIR /app
 
# Copy package files first (layer caching)
COPY package*.json ./
RUN npm ci --frozen-lockfile
 
# Pass backend API URL at build time
ARG VITE_API_URL=http://localhost:8080
ENV VITE_API_URL=$VITE_API_URL
 
# Copy source and build
COPY . .
RUN npm run build
 
# ─── Stage 2: Serve with Nginx ─────────────────────────────────
FROM nginx:stable-alpine AS runtime
 
# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf
 
# Copy our custom nginx config
COPY nginx.conf /etc/nginx/conf.d/
 
# Copy built React app from Stage 1
COPY --from=builder /app/dist /usr/share/nginx/html
 
EXPOSE 80
 
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost/index.html || exit 1
 
CMD ["nginx", "-g", "daemon off;"]
 