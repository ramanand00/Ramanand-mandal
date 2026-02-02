const Skill = require("../models/Skill");

exports.addSkill = async (req, res) => {
  const skill = await Skill.create(req.body);
  res.json(skill);
};

exports.getSkills = async (req, res) => {
  const skills = await Skill.find();
  res.json(skills);
};

exports.deleteSkill = async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.json({ message: "Skill removed" });
};
