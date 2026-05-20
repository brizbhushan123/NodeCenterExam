const express = require('express');
const router = express.Router();
const database = require('../../../config/database')
const authRoute = require('./authRoute');
const profileRoute = require('./profileRoute');
const subjectRoute = require('./subjectRoute.js');
database.connectDB();
router.use('/', authRoute);
router.use('/', profileRoute);
router.use('/',subjectRoute);
module.exports = router;