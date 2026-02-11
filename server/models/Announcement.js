const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ['COMPETITIONS', 'EVENTS', 'WORKSHOPS', 'MEETINGS', 'ANNOUNCEMENTS', 'NEWS'],
        default: 'ANNOUNCEMENTS',
    },
    priority: {
        type: String,
        enum: ['HIGH', 'MEDIUM', 'LOW'],
        default: 'MEDIUM',
    },
    image: {
        type: String, // Path to the uploaded image
        default: null,
    },
    important: {
        type: Boolean,
        default: false,
    },
    eventDate: {
        type: Date,
        default: null,
    },
    eventTime: {
        type: String,
        default: null,
    },
}, { timestamps: true });

module.exports = mongoose.model('Announcement', announcementSchema);
