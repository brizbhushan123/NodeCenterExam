const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const userSchema = new mongoose.Schema({
    USER_ID: {
        type: String,
        required: true,
      },
      EMAIL: {
        type: String,
        required: true,
      },
      USER_PASSWORD: {
        type: String,
        required: true,
      },
      CONTACT_NO: {
        type: String,
        required: true,
      },
      PROFILE: {
        type: String,
        required: true,
      },
      PROFILE_ID: {
        type: Number,
        required: true,
      },
      USER_NAME: {
        type: String,
        required: true,
      },
      ADD_USER_ID: {
        type: String,
        required: true,
      },
      ADD_DATE: {
        type: Date,
        required: true,
      },
      UPDATE_USER_ID: {
        type: String,
        required: true,
      },
      UPDATE_DATE: {
        type: Date,
        required: true,
      },
      ACTIVE: {
        type: Number,
        required: true,
      },
      SUBJECT_ID: {
        type: Number,
        required: true,
      },
      FORCE_UPDATE: {
        type: Number,
        required: true,
      },
      USER_DEVICE: {
        type: String,
        required: true,
      },
      VIEW_REPORT_PRIORITY: {
        type: String,
        required: true,
      },
      CENTER: {
        type: String,
      },
      SHORT_NAME: {
        type: String,
        required: true,
      },
      DOJ: {
        type: String,
        
      },
      token: {
        type: String,
       // required: true,
      },
  });
  userSchema.pre('save', async function (next) {
    try {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(this.password, salt);
      this.password = hashedPassword;
      next();
    } catch (error) {
      next(error);
    }
  });
  userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.USER_PASSWORD);
  };
  
module.exports = mongoose.model('user_login', userSchema);



