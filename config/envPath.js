const path = require('path');

// Construct the full path to the .env file based on the environment
const envPath = (process.env.NODE_ENV === 'production')
  ? path.resolve(process.cwd(), '.env.production')
  : path.resolve(process.cwd(), '.env');

module.exports = envPath;