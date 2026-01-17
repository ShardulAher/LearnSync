
const mongoose = require('mongoose');

const loginSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  ip: String,
});

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, enum: ['student', 'alumni'] },
  logins: [loginSchema] // 👈 Track logins
});

module.exports = mongoose.model('User', userSchema);

export default User;