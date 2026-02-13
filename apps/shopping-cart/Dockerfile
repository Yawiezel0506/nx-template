# FROM node:22-alpine
FROM public.ecr.aws/docker/library/node:22-alpine

WORKDIR /app

# Install curl for health checks
RUN apk add --no-cache curl

# Copy built dist from NX build
COPY dist/apps/shopping-cart/ .

# Install production dependencies
RUN npm ci --only=production

# Expose port 3000
EXPOSE 3000

# Run the application
CMD ["node", "main.js"]

