const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  const msg = await Message.create(req.body);
  res.json({ message: "Message sent" });
};

exports.getMessages = async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages);
};

exports.deleteMessage = async (req, res) => {
  await Message.findByIdAndDelete(req.params.id);
  res.json({ message: "Message deleted" });
};
