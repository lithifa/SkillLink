const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  level: String,
  tags: [String],
  language: String,
  price: Number,
  mode: String,
  date: String,
  time: String,
  duration: String,
  teacher: String,
  image: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Skill', skillSchema);
