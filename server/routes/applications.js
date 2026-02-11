const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// POST: Create a new application
router.post("/", async (req, res) => {
    try {
        const { name, email, phone, subPillar, faculty, year, reason } = req.body;
        const newApplication = new Application({
            name,
            email,
            phone,
            subPillar,
            faculty,
            year,
            reason
        });
        const savedApplication = await newApplication.save();
        res.status(201).json({ success: true, data: savedApplication });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET: List all applications
router.get("/", async (req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 });
        res.json({ success: true, data: applications });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT: Update status
router.put("/:id", async (req, res) => {
    try {
        const { status } = req.body;
        const updated = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json({ success: true, data: updated });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE: Remove application
router.delete("/:id", async (req, res) => {
    try {
        await Application.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Application deleted" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
