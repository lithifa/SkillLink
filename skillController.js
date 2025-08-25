const Skill = require('../models/SkillModel');

// Create a skill
exports.createSkill = async (req, res) => {
  try {
    const skillData = req.body;
    if (req.file) {
      skillData.image = req.file.filename;
    }
    const skill = new Skill(skillData);
    await skill.save();
    res.status(201).json(skill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all skills
exports.getSkills = async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
