// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const User = require("./models/User");
// require("dotenv").config();

// const productRoutes = require("./routes/productRoutes");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static("uploads"));

// // --- OTP STORAGE (Temporary for testing) ---
// let otpStore = {}; 

// // --- OTP ROUTES ---

// // 1. Send OTP Route
// app.post("/api/send-otp", (req, res) => {
//     const { email } = req.body;
//     if (!email) return res.status(400).json({ message: "Email is required" });

//     const otp = Math.floor(1000 + Math.random() * 9000); // Generate 4-digit code
//     otpStore[email] = otp; // Store it linked to the email

//     console.log(`📩 [SERVER] OTP for ${email} is: ${otp}`); // VIEW THIS IN TERMINAL

//     res.status(200).json({ message: "OTP sent successfully!" });
// });

// // 2. Verify OTP Route
// app.post("/api/verify-otp", async (req, res) => {
//   const { email, otp } = req.body;

//   if (otpStore[email] && otpStore[email].toString() === otp.toString()) {
//     delete otpStore[email];

//     try {
//       const user = await User.findOne({ email });

//       if (!user) {
//         return res.status(404).json({
//           success: false,
//           message: "User not found. Please signup first.",
//         });
//       }

//       res.status(200).json({
//         success: true,
//         message: "Login Successful",
//         name: user.name,
//         email: user.email,
//       });

//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }

//   } else {
//     res.status(400).json({
//       success: false,
//       message: "Invalid OTP",
//     });
//   }
// });

// // MongoDB Connection
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log(err));

// // Routes
// app.use("/products", productRoutes);

// // Test Route
// app.get("/", (req, res) => {
//   res.send("Backend is Running 🚀");
// });

// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });
// // ========================================
// // 🔹 SIGNUP ROUTE
// // ========================================

// app.post("/api/signup", async (req, res) => {
//   try {
//     const { name, email } = req.body;

//     const existingUser = await User.findOne({ email });

//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const newUser = new User({ name, email });
//     await newUser.save();

//     res.status(201).json({
//       success: true,
//       message: "Account created successfully",
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });
// require statements
console.log("🔥🔥🔥 THIS SERVER IS RUNNING 🔥🔥🔥");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const User = require("./models/User");
const productRoutes = require("./routes/productRoutes");

const app = express();

// ========================================
// 🔹 ENSURE UPLOADS FOLDER EXISTS
// ========================================
const uploadsPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath);
  console.log("📁 uploads folder created");
}

// ========================================
// 🔹 MIDDLEWARE
// ========================================
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadsPath));

// ========================================
// 🔹 OTP STORAGE (With Expiry)
// ========================================
// Structure:
// otpStore = {
//   email: { otp: 1234, expiresAt: timestamp }
// }
let otpStore = {};

// ========================================
// 🔹 SIGNUP ROUTE
// ========================================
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

// ========================================
// 🔹 SEND OTP
// ========================================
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
    };

    console.log("==================================");
    console.log("📩 EMAIL:", email);
    console.log("🔢 GENERATED OTP:", otp);
    console.log("⏳ EXPIRES AT:", new Date(otpStore[email].expiresAt));
    console.log("==================================");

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

// ========================================
// 🔹 VERIFY OTP
// ========================================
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

// ========================================
// 🔹 PRODUCT ROUTES
// ========================================
app.use("/products", productRoutes);

// ========================================
// 🔹 TEST ROUTE
// ========================================
app.get("/", (req, res) => {
  res.send("Backend is Running 🚀");
});

// ========================================
// 🔹 MONGODB CONNECTION
// ========================================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// ========================================
// 🔹 START SERVER
// ========================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});