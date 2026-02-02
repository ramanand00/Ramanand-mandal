const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const {
  createBlog,
  getBlogs,
  deleteBlog
} = require("../controllers/blog.controller");

router.post("/", auth, createBlog);
router.get("/", getBlogs);
router.delete("/:id", auth, deleteBlog);

module.exports = router;
