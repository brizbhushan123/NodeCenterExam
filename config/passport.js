
const passport = require('passport');
const BearerStrategy = require('passport-http-bearer').Strategy;
const user_login = require('../queries/adminQuery/userLoginQuery');
try {
  passport.use(new BearerStrategy(
    async function (token,done) {
      try{
        const userToken = await user_login.findValue({token:token});
        if(!userToken){
          return done(null, {user:"un authenticate user "});
        }
        return done(null, userToken, { scope: 'all' });

      }catch(error){
        console.log("Error Finding user "+error);
        return done(error);
      }
    
     }
  ));
} catch (error) {
  console.error('Passport configuration error:', error);
}

module.exports = passport;
