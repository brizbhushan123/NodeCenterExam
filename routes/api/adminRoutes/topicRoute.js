const express = require('express');
const router = express.Router();
const passport = require('../../../config/passport');
const { verifyToken } = require('../../../utils/tokenUtils');
const topicController = require('../../../controllers/admin/topicController');
const bearer = passport.authenticate('bearer', { session: false });
router.get('/topic',bearer,topicController.getTopic);