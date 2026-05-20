const envPath = require('../config/envPath');  // Import the dynamic path module
const dotenv = require('dotenv');
const obj = new Object;
dotenv.config({ path: envPath });
obj.MONGO_URI_MASTER = process.env.MONGO_URI_MASTER;
obj.JWT_SECRET = process.env.JWT_SECRET;
obj.MONGO_OPTIONS = process.env.MONGO_OPTIONS;
obj.MONGO_URI_EXAM = process.env.MONGO_URI_EXAM;

module.exports = obj;