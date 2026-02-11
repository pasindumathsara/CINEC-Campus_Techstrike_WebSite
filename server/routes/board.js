const express = require("express");
const router = express.Router();
const multer = require("multer");
const BoardMember = require("../models/BoardMember");
const path = require("path");
const fs = require("fs");

// Configure Multer for file upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = "uploads/board/";
        // Create directory if it doesn't exist
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

// GET all board members
router.get("/", async (req, res) => {
    try {
        const members = await BoardMember.find().sort({ order: 1, createdAt: 1 });
        res.json({ success: true, data: members });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST create a new board member
router.post("/", upload.single("image"), async (req, res) => {
    try {
        const { name, position, section, roleColor, order } = req.body;

        const newMember = new BoardMember({
            name,
            position,
            section,
            roleColor,
            order: order ? parseInt(order) : 0,
            image: req.file ? req.file.path.replace(/\\/g, '/') : null,
        });

        const savedMember = await newMember.save();
        res.status(201).json({ success: true, data: savedMember });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT update board member
router.put("/:id", upload.single("image"), async (req, res) => {
    try {
        const { name, position, section, roleColor, order } = req.body;

        let updateData = {
            name,
            position,
            section,
            roleColor,
            order: order ? parseInt(order) : 0,
        };

        if (req.file) {
            updateData.image = req.file.path.replace(/\\/g, '/');
            // Delete old image
            const oldMember = await BoardMember.findById(req.params.id);
            if (oldMember && oldMember.image) {
                try { fs.unlinkSync(oldMember.image); } catch (e) { }
            }
        }

        const updatedMember = await BoardMember.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json({ success: true, data: updatedMember });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE a board member
router.delete("/:id", async (req, res) => {
    try {
        const member = await BoardMember.findById(req.params.id);
        if (!member) return res.status(404).json({ success: false, message: "Member not found" });

        if (member.image) {
            try {
                fs.unlinkSync(member.image);
            } catch (e) {
                console.error("Error deleting image:", e);
            }
        }

        await BoardMember.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Member removed" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
