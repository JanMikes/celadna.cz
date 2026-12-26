module.exports = ({ env }) => ({
  url: '/dashboard',
  host: env('ADMIN_HOST', 'localhost'),
  apiToken: {
    salt: env('API_TOKEN_SALT'),
  },
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
});
