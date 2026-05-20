const mongoose = require('mongoose');
const constants = require('../constants/Constant');
const obj = new Object
console.log(constants.MONGO_URI_EXAM);
obj.connectDB = async () => {
  try {
    await mongoose.connect(constants.MONGO_URI_EXAM, {
      useNewUrlParser: true, // <-- no longer necessary
      useUnifiedTopology: true
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = obj;
