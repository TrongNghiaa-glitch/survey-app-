const mongoose = require('mongoose');

const OptionSchema = new mongoose.Schema({
  text: String,
  votes: { type: Number, default: 0 }
});

const QuestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  type: { type: String, enum: ['single','multiple','text'], default: 'single' },
  options: [OptionSchema]
});

const SurveySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isPublished: { type: Boolean, default: true },
  questions: [QuestionSchema]
}, { timestamps: true });

module.exports = mongoose.model('Survey', SurveySchema);
