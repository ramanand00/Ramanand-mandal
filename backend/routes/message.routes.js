const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const {
  sendMessage,
  getMessages,
  deleteMessage
} = require("../controllers/message.controller");

router.post("/", sendMessage);
router.get("/", auth, getMessages);
router.delete("/:id", auth, deleteMessage);

module.exports = router;
