const express = require('express');
const router = express.Router();
const surveyCtrl = require('../controllers/surveyCtrl');
const { auth } = require('../middleware/auth');

router.get('/', surveyCtrl.getSurveys);
router.get('/:id', surveyCtrl.getSurvey);
router.post('/', auth, surveyCtrl.createSurvey);
router.put('/:id', auth, surveyCtrl.updateSurvey);
router.delete('/:id', auth, surveyCtrl.deleteSurvey);
router.get('/:id/export', auth, surveyCtrl.exportResults);

module.exports = router;
