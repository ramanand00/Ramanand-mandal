const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    coverImage: String,
    tags: [String]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
