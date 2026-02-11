const express = require("express");
const router = express.Router();
const multer = require("multer");
const SubPillar = require("../models/SubPillar");
const path = require("path");
const fs = require("fs");

// Configure Multer for file upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = "uploads/pillars/";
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

// GET all subpillars
router.get("/", async (req, res) => {
    try {
        const pillars = await SubPillar.find().sort({ order: 1 });
        res.json({ success: true, data: pillars });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET specific subpillar by name
router.get("/:name", async (req, res) => {
    try {
        const pillar = await SubPillar.findOne({ name: req.params.name });
        if (!pillar) return res.status(404).json({ success: false, message: "SubPillar not found" });
        res.json({ success: true, data: pillar });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT update subpillar/head details
router.put("/:id", upload.single("headPhoto"), async (req, res) => {
    try {
        const { headName, headRole, headBio, headLinkedin, pillarMessage, description } = req.body;

        let updateData = {
            headName,
            headRole,
            headBio,
            headLinkedin,
            pillarMessage,
            description
        };

        if (req.file) {
            updateData.headPhoto = req.file.path.replace(/\\/g, '/');
            // Delete old image
            const oldPillar = await SubPillar.findById(req.params.id);
            if (oldPillar && oldPillar.headPhoto) {
                try { fs.unlinkSync(oldPillar.headPhoto); } catch (e) { }
            }
        }

        const updatedPillar = await SubPillar.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json({ success: true, data: updatedPillar });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
