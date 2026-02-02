require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("../config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("../routes/auth.routes"));
app.use("/api/projects", require("../routes/project.routes"));
app.use("/api/blogs", require("../routes/blog.routes"));
app.use("/api/skills", require("../routes/skill.routes"));
app.use("/api/profile", require("../routes/profile.routes"));
app.use("/api/messages", require("../routes/message.routes"));

module.exports = app;
