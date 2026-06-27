const Itinerary = require('../models/Itinerary');
const User = require('../models/User');

// @desc    Get all itineraries (Explore page with Search/Filter)
exports.getAllItineraries = async (req, res) => {
    try {
        const { location, category } = req.query;
        let query = {};

        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        if (category && category !== '') {
            query.category = category;
        }

        const itineraries = await Itinerary.find(query).populate('creator', 'name');
        res.json(itineraries);
    } catch (error) {
        console.error("Error in getAllItineraries:", error);
        res.status(500).json({ message: "Failed to fetch itineraries" });
    }
};

// @desc    Create new itinerary
exports.createItinerary = async (req, res) => {
    try {
        // FIXED: Added 'days' to destructuring so it captures the timeline array from req.body
        const { title, description, location, category, budget, days } = req.body;

        // DEBUG LOG: Check your VS Code terminal for this output
        console.log("Creating trip for user ID:", req.user.id);
        console.log("Payload received:", req.body);

        if (!title || !description || !location) {
            return res.status(400).json({ message: "Title, Description, and Location are required." });
        }

        const newItinerary = new Itinerary({
            title,
            description,
            location,
            category: category || 'general',
            budget: budget || '$',
            creator: req.user.id, 
            days: days || [] // FIXED: Saves the incoming form schedule array, falls back to empty if none provided
        });

        const savedItinerary = await newItinerary.save();
        res.status(201).json(savedItinerary);
    } catch (error) {
        console.error("Creation Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get current user's itineraries
exports.getMyItineraries = async (req, res) => {
    try {
        if (!req.user || !req.user.id) return res.json([]);
        const itineraries = await Itinerary.find({ creator: req.user.id });
        res.json(itineraries || []);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching your trips" });
    }
};

// @desc    Get single itinerary by ID
exports.getItineraryById = async (req, res) => {
    try {
        const itinerary = await Itinerary.findById(req.params.id).populate('creator', 'name');
        if (!itinerary) return res.status(404).json({ message: "Itinerary not found" });
        res.json(itinerary);
    } catch (error) {
        res.status(500).json({ message: "Invalid Itinerary ID format" });
    }
};

// @desc    Save/Bookmark trip
exports.saveItineraryToMyTrips = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const itineraryId = req.params.id;
        
        const alreadySaved = user.savedItineraries.some(id => id.toString() === itineraryId);

        if (alreadySaved) {
            user.savedItineraries = user.savedItineraries.filter(id => id.toString() !== itineraryId);
            await user.save();
            return res.json({ message: "Trip removed from your saved list!" });
        } else {
            user.savedItineraries.push(itineraryId);
            await user.save();
            return res.json({ message: "Trip saved to your profile!" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get saved itineraries for the current user
exports.getSavedItineraries = async (req, res) => {
    try {
        if (!req.user || !req.user.id) return res.json([]);
        const user = await User.findById(req.user.id).populate('savedItineraries');
        res.json(user.savedItineraries || []);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching your saved trips" });
    }
};

// @desc    Update an itinerary
exports.updateItinerary = async (req, res) => {
    try {
        const updated = await Itinerary.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ message: "Trip not found" });
        res.json(updated);
    } catch (error) {
        box.status(400).json({ message: error.message });
    }
};

// @desc    Delete an itinerary
exports.deleteItinerary = async (req, res) => {
    try {
        const itinerary = await Itinerary.findByIdAndDelete(req.params.id);
        if (!itinerary) return res.status(404).json({ message: "Trip not found" });
        res.json({ message: "Trip deleted successfully!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};