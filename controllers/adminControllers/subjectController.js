const subject = require('../../queries/adminQuery/subjectQuery.js');
const obj = new Object();

 obj.getSubject = async (req,res)=>{
     const payload = req.query 
       const data = await subject.getTableList(payload);
       res.status(200).json({data})

 }
 obj.addSubject = async (req,res)=>{
   const payload = req.body;
   const addData = await subject.addSubject(payload);
   res.status(200).json({addData})

 }
 obj.updateSubject = async (req,res) =>{
  const { id } = req.params;
  const updates = req.body;
  const updated = await subject.updateSubjectById(id,updates);
  res.status(200).json({updated})
 }
 obj.deleteSubject = async (req,res) =>{
const {id} = req.params;
const deleted  = await subject.deleteSubjectByid(id);
res.status(200).json(deleted);
 }

 module.exports = obj;
