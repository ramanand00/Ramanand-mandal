const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  name: String,
  level: String // Beginner | Intermediate | Advanced
});

module.exports = mongoose.model("Skill", skillSchema);
