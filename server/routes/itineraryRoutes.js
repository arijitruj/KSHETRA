const express = require('express');
const router = express.Router();
const {
  createItinerary,
  getMyItineraries,
  getItineraryById,
  updateItinerary,
  deleteItinerary,
  getCuratedItineraries
} = require('../controllers/itineraryController');
const { protect } = require('../middleware/authMiddleware');

// Public route: browse curated itineraries for any state/city
router.get('/curated', getCuratedItineraries);

router.use(protect); // Protected routes below require authentication

router.post('/', createItinerary);
router.get('/my', getMyItineraries);
router.get('/:id', getItineraryById);
router.put('/:id', updateItinerary);
router.delete('/:id', deleteItinerary);

module.exports = router;

