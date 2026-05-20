const jwt = require('jsonwebtoken');
const constants = require('../constants/Constant');
exports.genrateToken = function (user){
const payload = {id:user.id,user:user.USER_NAME}
const options = {expiresIn:'1h'};
return jwt.sign(payload, constants.JWT_SECRET, options);
}
exports.verifyToken = (req, res, next)=>{
    const bearerHeader = req.headers['authorization'];
    if (typeof bearerHeader !== 'undefined') {
        const bearerToken = bearerHeader.split(' ')[1];
        jwt.verify(bearerToken, constants.JWT_SECRET, (err, decoded) => {
            if (err) {
               // console.log(err);
              return res.status(403).json({error: 'Invalid Request ' });
              req.user = "";
            }
           
            next();
          });
    }else {
        // If no token is provided
        res.status(401).json({ message: 'Unauthorized' });
      }
}
// exports.blackListToken = (token)=>{
    
//  }


