const mongoose = require('mongoose');
const subject = require('../../models/adminModel/subjectModel');
const ObjectId = mongoose.Types.ObjectId;

const obj = {};

obj.getTableList = async (payload) => {
  const { draw, start, length, search } = payload;
  const totalRecords = await subject.countDocuments();
  const subjectData = await subject.find({
    // $or: [{ subjectName: searchRegex }]
  })
    .skip(parseInt(start))
    .limit(parseInt(length));
    currentId = 1;
    const filteredRecords = subjectData.map(sub=>{
      return {
        ...sub.toObject(),
        id:currentId++ 
      }
    })
  const finalValue = {
    draw: parseInt(draw),
    recordsTotal: totalRecords,
    recordsFiltered: filteredRecords.length,
    rows: filteredRecords,
  };

  return finalValue;
};

obj.addSubject = async ({ clientId, level, subjectName }) => {
  const insertData = [{
    subjectName,
    clientId: new ObjectId(clientId),
    level: level.toLowerCase()
  }];

  const inserted = await subject.insertMany(insertData);
  return inserted[0];
};
obj.updateSubjectById = async (updatedId,updates) =>{
  const id = new ObjectId(updatedId);
  const updated = await subject.findByIdAndUpdate(id,updates);
  return updated;
}
obj.deleteSubjectByid = async (id) =>{
  const deletedId = await subject.findByIdAndDelete(id);
  return deletedId;
}
module.exports = obj;
