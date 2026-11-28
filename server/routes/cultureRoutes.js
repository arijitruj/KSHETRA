const express = require('express');
const router = express.Router();
const { getCulturalThemes } = require('../controllers/cultureController');

router.get('/', getCulturalThemes);

module.exports = router;

