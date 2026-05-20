const mongoose = require('mongoose');
const ObjectId = mongoose.Types.ObjectId;
const userLogin = require('../../models/adminModel/userLoginModel');
const obj = new Object();
obj.selectUser = async (value)=>{
  users =  await userLogin.findOne({USER_ID:value});
 // console.log(users);
   return users;
}
obj.updateId = async (id,value)=>{
  const filter = { _id: new ObjectId(id) };
    const update = { $set: value };
    const result = await userLogin.updateOne(filter,update);
   result.matchedCount;
    result.modifiedCount;
    return result;
}
obj.updateToken = async(value)=>{
  users =  await userLogin.updateOne({token:value},{$set:{token:''}});
    return users;
}
obj.findValue = async(value)=>{
  users =  await userLogin.findOne(value);
    return users;
}
module.exports = obj;




