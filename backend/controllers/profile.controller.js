const Profile = require("../models/Profile");

exports.getProfile = async (req, res) => {
  const profile = await Profile.findOne();
  res.json(profile);
};

exports.updateProfile = async (req, res) => {
  const profile = await Profile.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true
  });
  res.json(profile);
};
