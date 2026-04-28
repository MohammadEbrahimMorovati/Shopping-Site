import express from "express";
import mongoose from "mongoose";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
const roundMoney = (value) => Number(Number(value || 0).toFixed(2));

// CREATE ORDER
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice
    } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: "No order items" });
    }

    // 🔐 Recalculate prices from DB
    let calculatedItemsPrice = 0;
    const validatedItems = [];

    for (const item of orderItems) {
      if (!mongoose.Types.ObjectId.isValid(item.product)) {
        return res.status(400).json({ message: "Invalid product ID" });
      }

      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.countInStock < item.quantity) {
        return res
          .status(400)
          .json({ message: `Not enough stock for ${product.title}` });
      }

      product.countInStock -= item.quantity;
      await product.save();

      calculatedItemsPrice += product.price * item.quantity;

      validatedItems.push({
        product: product._id,
        name: product.title,
        image: product.imageUrl,
        quantity: item.quantity,
        price: product.price
      });
    }

    const normalizedItemsPrice = roundMoney(itemsPrice);
    const normalizedTaxPrice = roundMoney(taxPrice);
    const normalizedShippingPrice = roundMoney(shippingPrice);
    const normalizedTotalPrice = roundMoney(totalPrice);
    const calculatedTotal = roundMoney(
      calculatedItemsPrice + normalizedTaxPrice + normalizedShippingPrice
    );

    if (normalizedItemsPrice && normalizedItemsPrice !== roundMoney(calculatedItemsPrice)) {
      return res.status(400).json({ message: "Items price mismatch" });
    }

    if (calculatedTotal !== normalizedTotalPrice) {
      return res.status(400).json({ message: "Price mismatch" });
    }

    const order = await Order.create({
      user: req.user._id,
      orderItems: validatedItems,
      shippingAddress,
      paymentMethod,
      itemsPrice: calculatedItemsPrice,
      taxPrice: normalizedTaxPrice,
      shippingPrice: normalizedShippingPrice,
      totalPrice: normalizedTotalPrice
    });

    res.status(201).json(order);
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET USER ORDERS
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET ALL ORDERS (ADMIN)
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const orders = await Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Order.countDocuments();

    res.json({
      orders,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE ORDER STATUS (ADMIN)
router.put("/:id/status", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["pending", "paid", "shipped", "cancelled"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findById(req.params.id);
    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.status = status;
    await order.save();

    res.json(order);
  } catch (error) {
    console.error("Update order status error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
