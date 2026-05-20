const express = require('express');
const database = require('../../config/database');
const router = express.Router();
const admin = require('./adminRoutes');
database.connectDB();
router.use('/admin', admin);
module.exports = router;
