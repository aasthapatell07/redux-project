const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const multer = require("multer");
const path = require("path");


// ========================================
// 🔹 MULTER CONFIGURATION
// ========================================

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });


// ========================================
// 🔹 GET ALL PRODUCTS
// ========================================

router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ========================================
// 🔹 GET SINGLE PRODUCT
// ========================================

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// ========================================
// 🔹 CREATE PRODUCT (Single Image)
// ========================================

router.post("/", upload.single("thumbnail"), async (req, res) => {
  try {
    const product = new Product({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      price: req.body.price,
      stock: req.body.stock,
      brand: req.body.brand,
      thumbnail: req.file ? req.file.filename : null,
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// ========================================
// 🔹 BULK INSERT (JSON ONLY)
// ========================================

router.post("/bulk", async (req, res) => {
  try {
    const products = await Product.insertMany(req.body);
    res.status(201).json(products);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
// ========================================
// UPDATE BULK IMAGES
// ========================================

router.put("/bulk-images", async (req, res) => {
  try {

    const products = req.body;

    for (let item of products) {
      await Product.findByIdAndUpdate(
        item._id,
        { thumbnail: item.thumbnail }
      );
    }

    res.json({
      message: "All images updated successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// ========================================
// 🔹 DELETE SINGLE PRODUCT
// ========================================

router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// ========================================
// 🔹 DELETE ALL PRODUCTS
// ========================================

router.delete("/", async (req, res) => {
  try {
    await Product.deleteMany({});
    res.json({ message: "All products deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


module.exports = router;