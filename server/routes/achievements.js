const express = require("express");
const router = express.Router();
const multer = require("multer");
const Achievement = require("../models/Achievement");
const path = require("path");
const fs = require("fs");

// Configure Multer for multiple files
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = "uploads/";
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

// GET all achievements
router.get("/", async (req, res) => {
    try {
        const achievements = await Achievement.find().sort({ createdAt: -1 });
        res.json({ success: true, data: achievements });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST create a new achievement
router.post("/", upload.array("images", 10), async (req, res) => {
    try {
        const { title, description, subpilers } = req.body;
        const imagePaths = req.files ? req.files.map(file => file.path.replace(/\\/g, "/")) : [];

        const newAchievement = new Achievement({
            title,
            description,
            subpilers,
            images: imagePaths
        });

        const savedAchievement = await newAchievement.save();
        res.status(201).json({ success: true, data: savedAchievement });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
