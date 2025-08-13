const Response = require('../models/Response');
const Survey = require('../models/Survey');

exports.submitResponse = async (req, res) => {
  const { surveyId, answers } = req.body;
  const userId = req.user ? req.user._id : null;

  try {
    const survey = await Survey.findById(surveyId);
    if (!survey) return res.status(404).json({ message: 'Survey not found' });

    if (!userId) return res.status(401).json({ message: 'Authentication required to submit survey' });

    // Check if user already submitted for this survey
    const existing = await Response.findOne({ survey: surveyId, user: userId });
    if (existing) {
      return res.status(400).json({ message: 'Bạn đã tham gia khảo sát này trước đó. Mỗi người chỉ được trả lời 1 lần.' });
    }

    // Update option vote counts for selections
    answers.forEach(ans => {
      if (ans.selectedOptions && ans.selectedOptions.length > 0) {
        const q = survey.questions.id(ans.questionId);
        if (q && q.options) {
          ans.selectedOptions.forEach(idx => {
            if (typeof idx === 'number' && q.options[idx]) q.options[idx].votes += 1;
          });
        }
      }
    });

    await survey.save();

    const resp = await Response.create({
      survey: survey._id,
      user: userId,
      answers
    });

    res.json({ message: 'Submitted', id: resp._id });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Bạn đã tham gia khảo sát này trước đó.' });
    }
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getResponsesBySurvey = async (req, res) => {
  const { id } = req.params;
  const responses = await Response.find({ survey: id });
  res.json(responses);
};
