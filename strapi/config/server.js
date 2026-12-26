module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  url: env("PUBLIC_URL", "http://localhost:1337"),
  // Trust X-Forwarded-* from Traefik (secure session cookie, real client IPs)
  proxy: { koa: true },
  app: {
    keys: env.array('APP_KEYS'),
  },
});
