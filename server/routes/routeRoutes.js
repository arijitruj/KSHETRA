const express = require('express');
const router = express.Router();
const { optimizeItineraryRoute } = require('../controllers/routeController');

router.post('/optimize', optimizeItineraryRoute);

module.exports = router;

