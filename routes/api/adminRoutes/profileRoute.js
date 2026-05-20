const express = require('express');
const router = express.Router();
const passport = require('../../../config/passport');
const { verifyToken } = require('../../../utils/tokenUtils');
const profileCont = require('../../../controllers/adminControllers/profileController')
const bearer = passport.authenticate('bearer', { session: false });
router.get('/get-profile',bearer,verifyToken,profileCont.getProfile);
router.get('/profiles',profileCont.getProfiles);
router.put('/profiles',profileCont.updatProfile);


module.exports = router
