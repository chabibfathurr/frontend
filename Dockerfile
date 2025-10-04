# -------- Build Stage --------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN apk update && apk upgrade
RUN npm ci

COPY . .

# Set environment variables for Vite build
# ARG VITE_API_BASE_URL
# ARG VITE_PAGE_DESCRIPTION
# ARG VITE_PAGE_TITLE
# ARG VITE_APP_CLIENT_ID

ENV VITE_API_BASE_URL="https://api.sample.id"
# ENV VITE_PAGE_DESCRIPTION=$VITE_PAGE_DESCRIPTION
# ENV VITE_PAGE_TITLE=$VITE_PAGE_TITLE
ENV VITE_APP_CLIENT_ID="ae69d64f-0642-4589-9c3b-aff121d0bd3c"

# Build the Vite app
RUN npm run build

# -------- Runtime Stage --------
FROM nginx:stable-alpine

# Install envsubst for runtime variable replacement
RUN apk add --no-cache gettext

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy built assets from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx template
COPY conf/nginx.conf /etc/nginx/templates/default.conf.template

# Copy entrypoint to replace env vars
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

EXPOSE 4700

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]