const express = require('express');
const router = express.Router();
const passport = require('../../../config/passport');
const { verifyToken } = require('../../../utils/tokenUtils');
const authCont = require('../../../controllers/adminControllers/authController')
const bearer = passport.authenticate('bearer', { session: false });
console.log(bearer);

router.post('/sign-in',authCont.signIn);
router.get('/protected', bearer, authCont.protectedEndpoint);
router.post('/sign-out',bearer,verifyToken,authCont.signOut);
router.get('/user-profile',bearer,authCont.useProfile);

module.exports = router