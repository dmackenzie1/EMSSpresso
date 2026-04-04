# Stage 1: Build the React application
FROM node:22-alpine AS builder
WORKDIR /app

# Copy root level package.json
COPY package*.json ./
# Copy workspace packages
COPY apps/client/package*.json ./apps/client/
COPY apps/server/package*.json ./apps/server/

# Install dependencies for the workspace
RUN npm ci

# Copy the application source code
COPY apps/client ./apps/client

# Build the client app
RUN npm run build --workspace=apps/client

# Stage 2: Serve the static files via Nginx
FROM nginx:alpine

# Copy the built assets from Stage 1 to Nginx's web root
COPY --from=builder /app/apps/client/dist /usr/share/nginx/html

# Replace default Nginx configuration
COPY nginx/client.conf /etc/nginx/conf.d/default.conf

# Expose HTTP only; TLS terminates at the external proxy service
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
