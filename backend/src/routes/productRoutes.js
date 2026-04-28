import express from "express";
import mongoose from "mongoose";
import { Product } from "../models/Product.js";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

// GET /api/products?search=&page=&limit=&brand=
router.get("/", async (req, res) => {
  try {
    const {
      search = "",
      brand = "",
      category = "",
      page = 1,
      limit = 8,
    } = req.query;

    const filter = {};
    
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }
    
    if (brand) {
      filter.brand = { $regex: brand, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Product.countDocuments(filter);

    res.json({
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (error) {
    console.error("Get product error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// CREATE PRODUCT (ADMIN)
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      imageUrl,
      image,
      brand,
      category,
      countInStock,
      oldPrice
    } = req.body;

    const normalizedPrice = toNumber(price);
    const normalizedOldPrice = oldPrice === "" ? undefined : toNumber(oldPrice);
    const normalizedCountInStock = toNumber(countInStock);
    const normalizedImageUrl = String(imageUrl || image || "").trim();

    if (!title?.trim() || normalizedPrice === undefined) {
      return res.status(400).json({ message: "Title and price are required" });
    }

    if (!normalizedImageUrl) {
      return res.status(400).json({ message: "Image is required" });
    }

    const product = await Product.create({
      title: title.trim(),
      description,
      price: normalizedPrice,
      oldPrice: normalizedOldPrice,
      imageUrl: normalizedImageUrl,
      brand,
      category,
      countInStock: normalizedCountInStock ?? 0
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE PRODUCT (ADMIN)
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    const payload = { ...req.body };

    if (payload.title !== undefined) payload.title = String(payload.title).trim();
    if (payload.price !== undefined) payload.price = toNumber(payload.price);
    if (payload.oldPrice !== undefined) {
      payload.oldPrice = payload.oldPrice === "" ? undefined : toNumber(payload.oldPrice);
    }
    if (payload.countInStock !== undefined) {
      payload.countInStock = toNumber(payload.countInStock);
    }
    if (payload.imageUrl !== undefined || payload.image !== undefined) {
      payload.imageUrl = String(payload.imageUrl || payload.image || "").trim();
    }

    delete payload.image;

    Object.assign(product, payload);
    const updatedProduct = await product.save();

    res.json(updatedProduct);
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE PRODUCT (ADMIN)
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
