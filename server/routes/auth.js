const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Register
router.post("/signup", async (req, res) => {
    try {
        const { fullName, email, password, universityId } = req.body;

        if (global.useMockDb) {
            const existingUser = global.mockUsers.find(u => u.email === email);
            if (existingUser) return res.status(400).json({ message: "User already exists (Mock)" });

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newUser = {
                _id: Date.now().toString(),
                fullName,
                email,
                password: hashedPassword,
                universityId
            };
            global.mockUsers.push(newUser);
            console.log("Mock User Created:", newUser);
            return res.status(201).json({ message: "User created successfully (Mock Mode)" });
        }

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const newUser = new User({
            fullName,
            email,
            password: hashedPassword,
            universityId,
        });

        await newUser.save();
        res.status(201).json({ message: "User created successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        let user;
        if (global.useMockDb) {
            user = global.mockUsers.find(u => u.email === email);
        } else {
            user = await User.findOne({ email });
        }

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Validate password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Generate Token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "secret", {
            expiresIn: "1h",
        });

        // Set cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
        });

        res.json({ message: "Login successful", user: { id: user._id, name: user.fullName, email: user.email } });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

router.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out successfully" });
});

// Middleware
const authMiddleware = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Configure Multer for Image Upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = "uploads/";
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});
const upload = multer({ storage });

// Wrapper to handle Multer errors
const uploadMiddleware = (req, res, next) => {
    upload.single("profileImage")(req, res, (err) => {
        if (err) {
            console.error("Multer Error:", err);
            return res.status(400).json({ message: "File upload error", error: err.message });
        }
        next();
    });
};

// Get Profile
router.get("/profile", authMiddleware, async (req, res) => {
    try {
        let user;
        if (global.useMockDb) {
            user = global.mockUsers.find(u => u._id === req.user.id);
            if (user) {
                // Return user without password
                const { password, ...userWithoutPassword } = user;
                user = userWithoutPassword;
            }
        } else {
            user = await User.findById(req.user.id).select("-password");
        }

        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Update Profile
router.put("/profile/update", authMiddleware, uploadMiddleware, async (req, res) => {
    console.log("Profile Update Request Received");
    console.log("User ID:", req.user.id);
    console.log("Body:", req.body);
    console.log("File:", req.file);
    console.log("Mock Mode:", global.useMockDb);

    try {
        const { fullName, phone, bio, github, linkedin } = req.body;
        let updateData = { fullName, phone, bio, github, linkedin };

        if (req.file) {
            updateData.profileImage = `/uploads/${req.file.filename}`;
        }

        if (global.useMockDb) {
            const userIndex = global.mockUsers.findIndex(u => u._id === req.user.id);
            console.log("Mock User Index:", userIndex);

            if (userIndex !== -1) {
                global.mockUsers[userIndex] = { ...global.mockUsers[userIndex], ...updateData };

                // Return updated user without password
                const { password, ...updatedUser } = global.mockUsers[userIndex];
                console.log("Updated Mock User:", updatedUser);
                return res.json(updatedUser);
            }
            console.log("User not found in Mock DB");
            return res.status(404).json({ message: "User not found (Mock)" });
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { $set: updateData },
            { new: true }
        ).select("-password");

        res.json(updatedUser);
    } catch (err) {
        console.error("Profile Update Error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

module.exports = router;
