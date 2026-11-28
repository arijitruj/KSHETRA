const express = require('express');
const router = express.Router();
const { getStates, getStateBySlug } = require('../controllers/stateController');

router.get('/', getStates);
router.get('/:slug', getStateBySlug);

module.exports = router;

