import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    min: 2,
    max: 255
  },
  email: {
    type: String,
    required: true,
    max: 255,
    min: 6,
    unique: true
  },
  password: {
  type: String,
  required: true,
  max: 1024
},
  date: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('User', userSchema);