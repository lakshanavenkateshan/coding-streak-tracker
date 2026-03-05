const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  userId: String,
  date: Date,
  platform: String,
  problemsSolved: Number,
  difficulty: String,
  timeSpent: Number
});

module.exports = mongoose.model("Activity", activitySchema);