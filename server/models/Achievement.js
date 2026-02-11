const mongoose = require("mongoose");

const AchievementSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    subpilers: { type: String, required: true },
    images: [{ type: String }], // Array of image paths
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Achievement", AchievementSchema);
