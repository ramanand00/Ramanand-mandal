const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: String,
  role: String,
  bio: String,
  resumeUrl: String,
  socialLinks: {
    github: String,
    linkedin: String,
    twitter: String,
    website: String
  }
});

module.exports = mongoose.model("Profile", profileSchema);
