const UserLoginQuery = require('../../queries/adminQuery/userLoginQuery')
const {genrateToken} = require('../../utils/tokenUtils')
const obj = new Object();
 obj.signIn = async(req,res)=>{
    try {
        const {userName,password} = req.body
        const  users  = await UserLoginQuery.selectUser(userName);
        if (!users || !(await users.comparePassword(password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
          }
        const token = genrateToken(users);
        users.token = token;
      const updateToken =   await UserLoginQuery.updateId(users.id,{'token':token});
        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
        console.log(error);

    }
    

}
obj.protectedEndpoint = async(req, res)=>{
    res.json({ error: 'Access granted to protected resource',user:req.user });
};
obj.signOut = async(req, res)=>{
    const bearerHeader = req.headers['authorization'];
    if (typeof bearerHeader !== 'undefined') {
        let token = bearerHeader.split(' ')[1];
        let updateToken = await UserLoginQuery.updateToken(users.id,{'token':token})
        res.status(200).json({error:"Your are logout "});
    
  }
};
obj.useProfile = async(req,res) =>{
    let object = new Object;
  if(req.user.USER_NAME){
    object.userName = req.user.USER_NAME;
    object.userId = req.user.USER_ID;
    object.userEmail = req.user.EMAIL;
    object.id = req.user._id;

    res.status(200).json({profile:object});
  }else{
    object.error = "Bad Request";
    res.status(200).json({profile:object});
  }
  
  }


module.exports = obj;