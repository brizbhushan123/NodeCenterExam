const userProfile = require('../../queries/adminQuery/profileQuery')
const obj = new Object;
obj.getProfile = async(req,res)=>{
   const payload = req.query //query use per
   const data = await userProfile.getTableList(payload);
   res.status(200).json({data})

}
obj.getProfiles = async(req,res)=>{
   const payload = req.query;
   const data = await userProfile.getProfilesList(payload);
   res.status(200).json({data})
}
obj.updatProfile = async(req,res)=>{
   const payload = req.body;
   const data = await userProfile.updateProfile(payload);
   res.status(200).json({payload})
}
//obj.updateProfile = 


module.exports = obj