FROM node:22-bookworm AS dev

RUN mkdir /app && chown 1000:1000 -R /app

WORKDIR /app

COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh
ENTRYPOINT ["docker-entrypoint.sh"]

CMD ["yarn", "develop"]

EXPOSE 1337


FROM dev AS prod

ENV NODE_ENV=production

COPY ./package.json ./yarn.lock ./

# @strapi/pack-up (build-time only) still declares node <=20, Strapi 4.26 itself supports 22
RUN yarn install --frozen-lockfile --ignore-engines --network-timeout 100000

COPY . .

# The admin panel has the public URL baked in, build it in CI (the server has too little memory for it)
ARG PUBLIC_URL=https://admin.celadna.cz
ARG ADMIN_HOST=admin.celadna.cz
RUN PUBLIC_URL=$PUBLIC_URL ADMIN_HOST=$ADMIN_HOST ADMIN_JWT_SECRET=build API_TOKEN_SALT=build APP_KEYS=build JWT_SECRET=build yarn build

CMD ["yarn", "start"]
