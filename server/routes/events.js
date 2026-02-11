const express = require("express");
const router = express.Router();
const multer = require("multer");
const Event = require("../models/Event");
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

// GET all events
router.get("/", async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 }); // Sort by date ascending
        res.json({ success: true, data: events });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST create a new event
router.post("/", upload.single("banner"), async (req, res) => {
    try {
        const { title, description, date, time, location, mode, capacity, subPillar, featured, registrationLink, contact, tags } = req.body;

        const newEvent = new Event({
            title,
            description,
            date,
            time,
            location,
            mode,
            capacity,
            subPillar,
            featured: featured === 'true', // FormData sends booleans as strings
            registrationLink,
            contact,
            tags,
            banner: req.file ? req.file.path : null, // Save file path
        });

        const savedEvent = await newEvent.save();
        res.status(201).json({ success: true, data: savedEvent });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET single event
router.get("/:id", async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ success: false, message: "Event not found" });
        res.json({ success: true, data: event });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT update event
router.put("/:id", upload.single("banner"), async (req, res) => {
    try {
        const { title, description, date, time, location, mode, capacity, subPillar, featured, registrationLink, contact, tags } = req.body;

        let updateData = {
            title,
            description,
            date,
            time,
            location,
            mode,
            capacity,
            subPillar,
            featured: featured === 'true',
            registrationLink,
            contact,
            tags,
        };

        if (req.file) {
            updateData.banner = req.file.path;
            // Ideally delete old image here
            const oldEvent = await Event.findById(req.params.id);
            if (oldEvent && oldEvent.banner) {
                try { fs.unlinkSync(oldEvent.banner); } catch (e) { }
            }
        }

        const updatedEvent = await Event.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json({ success: true, data: updatedEvent });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE an event
router.delete("/:id", async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ success: false, message: "Event not found" });

        // Optionally delete the image file from server
        if (event.banner) {
            // This is a simple implementation, handling errors gracefully
            try {
                fs.unlinkSync(event.banner);
            } catch (e) {
                console.error("Error deleting image:", e);
            }
        }

        await Event.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Event removed" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
