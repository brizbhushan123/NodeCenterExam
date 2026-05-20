const mongoose = require('mongoose');
const userLogin = require('../../models/adminModel/userLoginModel');
const obj = new Object();
obj.getTableList = async(payload)=>{
        const { draw, start, length, search } = payload;
              const searchRegex = '';
                const totalRecords = await userLogin.countDocuments();
        const filteredRecords = await userLogin.find({
          $or: [
            { USER_ID: searchRegex },
            { USER_NAME: searchRegex },
          ],
        },{USER_PASSWORD:0,VIEW_REPORT_PRIORITY:0,token:0})
          .skip(parseInt(start))
          .limit(parseInt(length));
    
        const finleValue = {
          draw: parseInt(draw),
          recordsTotal: totalRecords,
          recordsFiltered: filteredRecords.length,
          data: filteredRecords,
        }
      return finleValue;

}

obj.getProfilesList = async(payload)=>{
  const {limit,page,search} = payload;
  const check = Object.keys(payload).length > 0 
  const data = new Object();
  if(check == false){
     data.rows = await userLogin.aggregate([
      {$project:{USER_PASSWORD:0,VIEW_REPORT_PRIORITY:0,token:0}},
      {
      $match:{
        $or:[
          { USER_ID: { $regex: search, $options: 'i' }},
          { CONTACT_NO: { $regex: search, $options: 'i' }},
          { EMAIL: { $regex: search, $options: 'i' }},
          { USER_NAME: { $regex: search, $options: 'i' } }
         ]
             }
      },
      { $sort: { name: 1 } },
      {$skip:0},
      {$limit:10},

  ]);
  data.limitParPage=10;
  }else{
   
    data.rows = await userLogin.aggregate([
      {$project:{USER_PASSWORD:0,VIEW_REPORT_PRIORITY:0,token:0}},
      {
      $match:{
        $or:[
          { USER_ID: { $regex: search, $options: 'i' }},
          { CONTACT_NO: { $regex: search, $options: 'i' }},
          { EMAIL: { $regex: search, $options: 'i' }},
          { USER_NAME: { $regex: search, $options: 'i' } }
         ]
             }
      },
      { $sort: { name: 1 } },
      {$skip:parseInt(page)*parseInt(page)},
      {$limit:parseInt(limit)},

  ]);
  data.limitParPage=parseInt(limit);
    
  }
  const results = await userLogin.aggregate([
    {
      $match:{
        $or:[
          { USER_ID: { $regex: search, $options: 'i' }},
          { CONTACT_NO: { $regex: search, $options: 'i' }},
          { EMAIL: { $regex: search, $options: 'i' }},
          { USER_NAME: { $regex: search, $options: 'i' } }
         ]
             }
      },
    { $group: { _id: null, count: { $sum: 1 } } },

]);
data.totalCount = results.length > 0 ? results[0].count : 0;
 return data;


}
obj.updateProfile = async (payload)=>{
const {_id} = payload;
var data = {CENTER:payload.CENTER}
const id = new mongoose.Types.ObjectId(_id);
const updatedData = await userLogin.updateOne({_id:id},{$set:payload});
return updatedData;

}

module.exports = obj;