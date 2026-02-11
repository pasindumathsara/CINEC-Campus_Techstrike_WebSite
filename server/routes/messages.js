const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// POST: Send new message
router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newMessage = new Message({ name, email, message });
        const savedMessage = await newMessage.save();
        res.status(201).json({ success: true, data: savedMessage });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET: List all messages
router.get("/", async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json({ success: true, data: messages });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT: Mark as read
router.put("/:id", async (req, res) => {
    try {
        const updatedMessage = await Message.findByIdAndUpdate(
            req.params.id,
            { read: true },
            { new: true }
        );
        res.json({ success: true, data: updatedMessage });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PATCH: Mark as read (alternate route)
router.patch("/:id/read", async (req, res) => {
    try {
        const updatedMessage = await Message.findByIdAndUpdate(
            req.params.id,
            { read: true },
            { new: true }
        );
        res.json({ success: true, data: updatedMessage });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
