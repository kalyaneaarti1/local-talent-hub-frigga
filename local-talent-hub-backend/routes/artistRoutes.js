const express = require('express');
const router = express.Router();
const { 
  getArtistProfile, 
  updateArtistProfile, 
  getAllArtists 
} = require('../controllers/artistController');

// १. सर्व आर्टिस्ट्स मिळवण्यासाठी (ViewProfile.jsx साठी)
router.get('/all', getAllArtists);

// २. एका विशिष्ट आर्टिस्टचा प्रोफाईल मिळवण्यासाठी (ArtistProfile.jsx साठी)
router.get('/profile/:email', getArtistProfile);

// ३. आर्टिस्टचा प्रोफाईल सेव्ह/अपडेट करण्यासाठी (ArtistProfile.jsx साठी)
router.post('/update-profile', updateArtistProfile);

module.exports = router;