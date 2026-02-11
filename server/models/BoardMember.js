const mongoose = require('mongoose');

const boardMemberSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    position: {
        type: String,
        required: true,
    },
    section: {
        type: String,
        required: true,
        // Example: "Executive Board", "Pillar Heads"
    },
    image: {
        type: String, // Path to the uploaded image
        default: null,
    },
    roleColor: {
        type: String,
        default: '#3b82f6',
    },
    order: {
        type: Number,
        default: 0,
    }
}, { timestamps: true });

module.exports = mongoose.model('BoardMember', boardMemberSchema);
