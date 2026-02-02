const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const {
  addSkill,
  getSkills,
  deleteSkill
} = require("../controllers/skill.controller");

router.post("/", auth, addSkill);
router.get("/", getSkills);
router.delete("/:id", auth, deleteSkill);

module.exports = router;
