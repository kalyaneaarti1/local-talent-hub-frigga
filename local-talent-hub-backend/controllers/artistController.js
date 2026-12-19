const User = require('../models/User'); // किंवा तुमचा Artist schema

// 1. सर्व आर्टिस्ट्स मिळवण्यासाठी (ViewProfile.jsx साठी)
const getAllArtists = async (req, res) => {
  try {
    // केवळ 'artist' रोल असणारे युझर्स शोधणे
    const artists = await User.find({ role: 'artist' });
    res.status(200).json(artists);
  } catch (error) {
    console.error("Error fetching all artists:", error);
    res.status(500).json({ message: "Server error fetching artists" });
  }
};

// 2. एका विशिष्ट आर्टिस्टचा प्रोफाईल मिळवण्यासाठी
const getArtistProfile = async (req, res) => {
  try {
    const artist = await User.findOne({ email: req.params.email, role: 'artist' });
    if (!artist) {
      return res.status(404).json({ message: "Artist not found" });
    }
    res.status(200).json(artist);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching profile" });
  }
};

// 3. आर्टिस्टचा प्रोफाईल अपडेट करण्यासाठी
const updateArtistProfile = async (req, res) => {
  try {
    const { email, category, skills, experience, price, phone, bio } = req.body;

    // ईमेलद्वारे आर्टिस्ट शोधून त्याची सर्व माहिती अपडेट करणे
    const updatedArtist = await User.findOneAndUpdate(
      { email: email },
      { 
        category, 
        skills, 
        experience, 
        price, 
        phone, 
        bio 
      },
      { new: true } // नवीन अपडेट झालेला डेटा रिटर्न करण्यासाठी
    );

    if (!updatedArtist) {
      return res.status(404).json({ message: "Artist profile not found" });
    }

    res.status(200).json({ 
      message: "Profile updated successfully!", 
      artist: updatedArtist 
    });

  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Server error updating profile" });
  }
};

module.exports = {
  getAllArtists,
  getArtistProfile,
  updateArtistProfile
};