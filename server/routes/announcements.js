const express = require("express");
const router = express.Router();
const multer = require("multer");
const Announcement = require("../models/Announcement");
const path = require("path");
const fs = require("fs");

// Configure Multer for file upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = "uploads/";
        // Create directory if it doesn't exist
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

// GET all announcements
router.get("/", async (req, res) => {
    try {
        // Sort by createdAt desc (newest first) or by important/priority? 
        // Let's sort created desc for "Latest from the Club" logic
        const announcements = await Announcement.find().sort({ createdAt: -1 });
        res.json({ success: true, data: announcements });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST create a new announcement
router.post("/", upload.single("image"), async (req, res) => {
    try {
        const { title, description, author, category, priority, important, eventDate, eventTime } = req.body;

        const newAnnouncement = new Announcement({
            title,
            description,
            author,
            category,
            priority,
            important: important === 'true', // FormData sends booleans as strings
            eventDate: eventDate || null,
            eventTime: eventTime || null,
            image: req.file ? req.file.path : null, // Save file path if uploaded
        });

        const savedAnnouncement = await newAnnouncement.save();
        res.status(201).json({ success: true, data: savedAnnouncement });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET single announcement
router.get("/:id", async (req, res) => {
    try {
        const announcement = await Announcement.findById(req.params.id);
        if (!announcement) return res.status(404).json({ success: false, message: "Announcement not found" });
        res.json({ success: true, data: announcement });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT update announcement
router.put("/:id", upload.single("image"), async (req, res) => {
    try {
        const { title, description, author, category, priority, important, eventDate, eventTime } = req.body;

        let updateData = {
            title,
            description,
            author,
            category,
            priority,
            important: important === 'true',
            eventDate: eventDate || null,
            eventTime: eventTime || null,
        };

        if (req.file) {
            updateData.image = req.file.path;
            // Ideally delete old image here
            const oldAnnouncement = await Announcement.findById(req.params.id);
            if (oldAnnouncement && oldAnnouncement.image) {
                try { fs.unlinkSync(oldAnnouncement.image); } catch (e) { }
            }
        }

        const updatedAnnouncement = await Announcement.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json({ success: true, data: updatedAnnouncement });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE an announcement
router.delete("/:id", async (req, res) => {
    try {
        const announcement = await Announcement.findById(req.params.id);
        if (!announcement) return res.status(404).json({ success: false, message: "Announcement not found" });

        // Optionally delete the image file from server
        if (announcement.image) {
            try {
                fs.unlinkSync(announcement.image);
            } catch (e) {
                console.error("Error deleting image:", e);
            }
        }

        await Announcement.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Announcement removed" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
