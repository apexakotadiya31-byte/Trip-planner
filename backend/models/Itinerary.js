const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    category: { type: String, default: 'general' },
    budget: { type: String, default: '$' },
    days: [{
        dayNumber: Number,
        activities: [{
            time: String,
            title: String,
            description: String,
            location: String
        }]
    }],
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Itinerary', itinerarySchema);