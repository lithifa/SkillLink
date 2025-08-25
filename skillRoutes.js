const express = require('express');
const router = express.Router();
const { createSkill, getSkills } = require('../controllers/skillController');
const upload = require('../middleware/uploadMiddleware');

// POST a skill
router.post('/', upload.single('image'), createSkill);

// GET all skills
router.get('/', getSkills);

module.exports = router;
