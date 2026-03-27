const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const User = require("./models/User");
const productRoutes = require("./routes/productRoutes");
const app = express();

//  ENSURE UPLOADS FOLDER EXISTS
const uploadsPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath);
  console.log("📁 uploads folder created");
}


//  MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadsPath));


//  OTP STORAGE (With Expiry)
let otpStore = {};

//  SIGNUP ROUTE
app.post("/api/signup", async (req, res) => {
  try {
    let { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and Email required",
      });
    }

    email = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const newUser = new User({ name, email });
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "Account created successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

//  SEND OTP
app.post("/api/send-otp", async (req, res) => {
  try {
    let { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    email = email.toLowerCase().trim();

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please signup first.",
      });
    }

    const otp = Math.floor(1000 + Math.random() * 9000);

    otpStore[email] = {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes expiry
    createdAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
};

  
    console.log("📩 EMAIL:", email);
    console.log("🔢 GENERATED OTP:", otp);
    console.log("⏳ EXPIRES AT:", new Date(otpStore[email].expiresAt));
    res.status(200).json({
      success: true,
      message: "OTP sent successfully!",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

//  VERIFY OTP
app.post("/api/verify-otp", async (req, res) => {
  try {
    let { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    email = email.toLowerCase().trim();
    otp = otp.toString().trim();

    const storedData = otpStore[email];

    if (!storedData) {
      return res.status(400).json({
        success: false,
        message: "OTP not found or expired",
      });
    }

    // Check expiry
    if (Date.now() > storedData.expiresAt) {
      delete otpStore[email];
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    // Check OTP match
    if (storedData.otp.toString() !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // OTP correct → delete it
    delete otpStore[email];

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please signup first.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login Successful",
      name: user.name,
      email: user.email,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

//  PRODUCT ROUTES
app.use("/products", productRoutes);

//  TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is Running 🚀");
});

//  MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

//  START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});