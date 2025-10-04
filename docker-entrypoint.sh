#!/bin/sh
set -e

# Replace env vars in template → nginx final config
envsubst '${VITE_APP_CLIENT_ID} ${VITE_API_BASE_URL}' \
  < /etc/nginx/templates/default.conf.template \
  > /etc/nginx/conf.d/default.conf

exec "$@"
