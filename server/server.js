// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/events");
const messageRoutes = require("./routes/messages");
const applicationRoutes = require("./routes/applications");
const achievementRoutes = require("./routes/achievements");
const announcementRoutes = require("./routes/announcements");
const boardRoutes = require("./routes/board");
const subpillarRoutes = require("./routes/subpillars");
const SubPillar = require("./models/SubPillar");
const path = require("path");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://10.165.86.81:3000",
    "http://10.165.86.81:5173"
  ], // Allow local and network access for both Client and Admin
  credentials: true
}));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect MongoDB
// Connect MongoDB
mongoose.connect(process.env.MONGO_URI || process.env.DB_URI || "mongodb://127.0.0.1:27017/techstrike", {
  serverSelectionTimeoutMS: 5000 // Fail fast if no connection
})
  .then(async () => {
    console.log("✅ MongoDB Connected");
    // Initialize SubPillars if empty
    try {
      const count = await SubPillar.countDocuments();
      if (count === 0) {
        const initialPillars = [
          {
            name: "E-Sports",
            description: "Compete and excel in various gaming tournaments.",
            headName: "Seniru Ekanayaka",
            headRole: "Head of E-Sports",
            pillarMessage: "Welcome to the E-Sports pillar! Our goal is to build a friendly community of gamers who enjoy teamwork, smart play, and new ideas. Whether you want to compete, learn, or work with others, we give you chances to improve your skills and show your talent.",
            headBio: "Seniru Ekanayaka leads the E-Sports pillar as an undergraduate of Batch 08 – UK BSc (Hons) Computer Science at CINEC Campus.",
            headLinkedin: "https://linkedin.com/in/seniru-ekanayaka",
            order: 1
          },
          {
            name: "Professional Development (Web Development & IoT)",
            description: "Learn web development, IoT, and enhance your tech skills.",
            headName: "Yohan Bimantha",
            headRole: "Head of Web & IoT",
            pillarMessage: "Welcome to the Professional Development pillar! We focus on web development, IoT, and practical projects to help students get ready for the tech industry. Join us to learn new skills, create ideas, and build useful projects together!",
            headBio: "Yohan Bimantha leads the Professional Development (Web Development & IoT) pillar as an undergraduate of UGC - Software Engineering Batch 06 at CINEC Campus.",
            headLinkedin: "https://linkedin.com/in/sophialee",
            order: 2
          },
          {
            name: "Graphic Design",
            description: "Unleash your creativity with modern design tools.",
            headName: "Muvindu Kaushan",
            headRole: "Head of Graphic Design",
            pillarMessage: "Welcome to the Graphic Design pillar! We support creativity, modern design ideas, branding, and visual storytelling. Join our events and workshops to get inspired and turn your ideas into great designs!",
            headBio: "Muvindu Kaushan leads the graphic Design pillar as an undergraduate of UGC - Software Engineering Batch 04 at CINEC Campus.",
            headLinkedin: "https://linkedin.com/in/michaelgreen",
            order: 3
          }
        ];
        await SubPillar.insertMany(initialPillars);
        console.log("🌱 SubPillars Initialized");
      }
    } catch (err) {
      console.error("❌ Failed to initialize SubPillars:", err.message);
    }
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Failed:", err.message);
    console.log("⚠️ Switching to MOCK DATABASE MODE (In-Memory)");
    global.useMockDb = true;
    global.mockUsers = []; // Simple in-memory store
  });

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/board", boardRoutes);
app.use("/api/subpillars", subpillarRoutes);

// Example Route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
