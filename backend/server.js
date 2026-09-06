const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const issueRoutes = require("./routes/issueRoutes");
const lostFoundRoutes = require("./routes/lostFoundRoutes");
const eventRoutes = require("./routes/eventRoutes");
const noticeRoutes = require("./routes/noticeRoutes");
const authRoutes = require("./routes/authRoutes");
const testAuthRoutes = require("./routes/testAuthRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/issues", issueRoutes);
app.use("/api/lost-found", lostFoundRoutes);
app.use("/api/events", eventRoutes);
app.use(
  "/api/notices",
  noticeRoutes
);
app.use("/api/auth", authRoutes);
app.use("/api/test-auth", testAuthRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "CampusHub Backend is Running 🚀",
    database: "MongoDB Connected"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});