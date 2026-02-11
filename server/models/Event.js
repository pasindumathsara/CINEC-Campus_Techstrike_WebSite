const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    date: {
        type: String, // Changed to String to better handle date input from form if needed, or keep Date but ensure format
        required: true,
    },
    time: {
        type: String,
        required: true,
    },
    location: {
        type: String,
    },
    mode: {
        type: String,
        enum: ["Online", "On-site", "Hybrid"],
    },
    capacity: {
        type: Number,
    },
    subPillar: {
        type: String,
        enum: [
            "E-Sports",
            "Professional Development",
            "Graphic Design",
            "Entrepreneurship & Industrial Relations",
        ],
        required: true,
    },
    banner: {
        type: String, // Path to image
    },
    featured: {
        type: Boolean,
        default: false,
    },
    registrationLink: {
        type: String,
    },
    contact: {
        type: String,
    },
    tags: {
        type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model("Event", EventSchema);
