const express = require('express');
const router = express.Router();
const responseCtrl = require('../controllers/responseCtrl');
const { auth } = require('../middleware/auth');

// require auth to submit -> ensures 1 response per user
router.post('/', auth, responseCtrl.submitResponse);
router.get('/survey/:id', auth, responseCtrl.getResponsesBySurvey);

module.exports = router;
