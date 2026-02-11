const mongoose = require('mongoose');

const subPillarSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true,
    },
    headName: {
        type: String,
        default: 'TBD'
    },
    headRole: {
        type: String,
        default: 'Pillar Head'
    },
    headBio: {
        type: String,
        default: ''
    },
    headLinkedin: {
        type: String,
        default: ''
    },
    headPhoto: {
        type: String, // Path to the uploaded image
        default: null,
    },
    pillarMessage: {
        type: String,
        default: ''
    },
    order: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('SubPillar', subPillarSchema);
