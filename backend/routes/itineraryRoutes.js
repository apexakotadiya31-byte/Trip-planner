const express = require('express');
const router = express.Router();
const {
  getAllItineraries,
  getItineraryById,
  createItinerary,
  updateItinerary,
  deleteItinerary,
  getMyItineraries,
  saveItineraryToMyTrips,
  getSavedItineraries // This must exist in the controller!
} = require('../controllers/itineraryController');

// Import your auth middleware
const protect = require('../middleware/auth'); 

// --- PUBLIC ROUTES ---
router.get('/', getAllItineraries);
router.get('/:id', getItineraryById);

// --- PROTECTED ROUTES ---
router.post('/', protect, createItinerary);
router.get('/user/my-trips', protect, getMyItineraries);
router.get('/user/saved-trips', protect, getSavedItineraries);
router.post('/:id/save', protect, saveItineraryToMyTrips);
router.put('/:id', protect, updateItinerary);
router.delete('/:id', protect, deleteItinerary);

module.exports = router;