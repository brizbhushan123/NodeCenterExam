const express = require('express');
const router = express.Router();
const passport = require('../../../config/passport.js');
const { verifyToken } = require('../../../utils/tokenUtils.js');
const subjectCont = require('../../../controllers/adminControllers/subjectController.js');
const bearer = passport.authenticate('bearer', { session: false });
router.get('/subject',bearer,subjectCont.getSubject);
router.post('/subject',bearer,subjectCont.addSubject);
router.patch('/subject/:id',bearer,subjectCont.updateSubject);
router.delete('/subject/:id',bearer,subjectCont.deleteSubject);

module.exports = router;






