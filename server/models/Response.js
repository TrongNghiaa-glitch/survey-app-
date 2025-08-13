const mongoose = require('mongoose');

const AnswerSchema = new mongoose.Schema({
  questionId: mongoose.Schema.Types.ObjectId,
  selectedOptions: [Number],
  text: String
});

const ResponseSchema = new mongoose.Schema({
  survey: { type: mongoose.Schema.Types.ObjectId, ref: 'Survey' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' , default: null},
  answers: [AnswerSchema]
}, { timestamps: true });

// ensure one response per user per survey
ResponseSchema.index({ survey: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Response', ResponseSchema);
