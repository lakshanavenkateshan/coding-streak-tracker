const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 }
});

module.exports = mongoose.model("User", userSchema);