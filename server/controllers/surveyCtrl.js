const Survey = require('../models/Survey');
const Response = require('../models/Response');
const { Parser } = require('json2csv');

exports.createSurvey = async (req, res) => {
  try {
    const data = req.body;
    data.creator = req.user._id;
    const survey = await Survey.create(data);
    res.json(survey);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateSurvey = async (req, res) => {
  try {
    const { id } = req.params;
    const survey = await Survey.findById(id);
    if (!survey) return res.status(404).json({ message: 'Not found' });
    if (!survey.creator.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });
    Object.assign(survey, req.body);
    await survey.save();
    res.json(survey);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getSurveys = async (req, res) => {
  const surveys = await Survey.find().populate('creator','name email').lean();
  res.json(surveys);
};

exports.getSurvey = async (req, res) => {
  const survey = await Survey.findById(req.params.id).lean();
  if (!survey) return res.status(404).json({ message: 'Not found' });
  res.json(survey);
};

exports.deleteSurvey = async (req, res) => {
  const survey = await Survey.findById(req.params.id);
  if (!survey) return res.status(404).json({ message: 'Not found' });
  if (!survey.creator.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });
  await survey.remove();
  res.json({ message: 'Deleted' });
};

exports.exportResults = async (req, res) => {
  const { id } = req.params;
  const responses = await Response.find({ survey: id }).lean();
  const rows = responses.map(r => {
    const row = { responseId: r._id, createdAt: r.createdAt };
    r.answers.forEach((a, i) => {
      row[`q_${i}`] = a.text ? a.text : (a.selectedOptions || []).join('|');
    });
    return row;
  });
  const parser = new Parser();
  const csv = parser.parse(rows);
  res.header('Content-Type','text/csv');
  res.attachment(`survey_${id}_responses.csv`);
  res.send(csv);
};
