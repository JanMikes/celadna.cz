FROM ghcr.io/thedevs-cz/php:8.5 AS dev

ENV SERVER_NAME=":8080"

COPY .docker/Caddyfile /etc/caddy/Caddyfile

# Traefik only routes to healthy containers, so check often until the first success
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --start-interval=1s \
    CMD curl -fsS -o /dev/null http://localhost:8080/robots.txt || exit 1


FROM node:22-bookworm AS js-builder

WORKDIR /build

COPY package.json yarn.lock webpack.config.js ./
RUN yarn install --frozen-lockfile

COPY ./assets ./assets

RUN yarn run build


FROM dev AS prod

# 1 CPU would mean 2 PHP threads, and a page spends most of its time waiting for Strapi
ENV APP_ENV="prod" \
    APP_DEBUG=0 \
    PHP_OPCACHE_VALIDATE_TIMESTAMPS=0 \
    FRANKENPHP_CONFIG="num_threads 8"

RUN rm "$PHP_INI_DIR/conf.d/xx-php-ext-xdebug.ini"

# Intentionally split into multiple steps to leverage docker layer caching
COPY composer.json composer.lock symfony.lock ./
RUN composer install --no-dev --no-interaction --no-scripts --no-autoloader

COPY . .
COPY --from=js-builder /build/public/build ./public/build

RUN composer install --no-dev --no-interaction --classmap-authoritative \
    && mkdir -p var/cache var/log /data/caddy /config/caddy \
    && chown -R www-data:www-data var /data /config

# The code stays owned by root: a compromised application cannot change it
USER www-data
