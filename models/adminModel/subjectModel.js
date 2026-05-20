const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
subjectName:{
    type:String,
    required:true,
    trim:true
},
clientId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'user_login',
    require:true
},
description:{
    type:String,
    default:''
},
level:{
    type:'String',
    enum:['beginner', 'intermediate', 'advanced'],
    required: true
},
isActive:{
    type:Boolean,
    default:true,
}

})

const Subject =mongoose.model('subject',SubjectSchema);
module.exports = Subject;