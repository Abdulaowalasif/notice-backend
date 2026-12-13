
const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  category: {
    type: String,
    required: true,
    enum: ["classes", "general", "exams"]
  },
  title_en: {
    type: String,
    required: true
  },
  title_bn: {
    type: String,
    required: true
  },
  body_en: {
    type: String,
    required: true
  },
  body_bn: {
    type: String,
    required: true
  },
  published_at: {
    type: String,
    required: true
  },
  is_read: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Notice", noticeSchema);
