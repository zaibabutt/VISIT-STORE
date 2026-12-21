
const Order = require("../models/Order");
const Product = require("../models/Product");
const crypto = require("crypto");

// Create new order
const createOrder = async (req, res) => {
  try {
    const { customer, items, paymentMethod, paymentScreenshot } = req.body;

    if (
      !customer?.name?.trim() ||
      !customer?.phone?.trim() ||
      !customer?.address?.trim()
    ) {
      return res.status(400).json({
        message: "Please provide complete customer details.",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty.",
      });
    }

    if (!["COD", "EasyPaisa"].includes(paymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method.",
      });
    }

    if (
      paymentMethod === "EasyPaisa" &&
      (typeof paymentScreenshot !== "string" || !paymentScreenshot.trim())
    ) {
      return res.status(400).json({
        message: "EasyPaisa payment proof is required.",
      });
    }

    // Get trusted product prices from MongoDB
    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const productId = String(item.id || item.productId || "");
      const quantity = Number(item.quantity);

      if (!productId || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: "Invalid product or quantity.",
        });
      }

      const product = await Product.findOne({
        frontendId: productId,
      });

      if (!product) {
        return res.status(404).json({
          message: `Product not found: ${productId}`,
        });
      }

      const price = Number(product.price);

      orderItems.push({
        productId: product.frontendId,
        name: product.name,
        productType: product.productType,
        category: product.category?.[0] || "",
        image: product.image || product.images?.[0] || "",
        price,
        quantity,
      });

      totalAmount += price * quantity;
    }

    const order = await Order.create({
      orderNumber: `AEV-${crypto.randomBytes(5).toString("hex").toUpperCase()}`,
      user: req.user?._id || null,
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
      },
      items: orderItems,
      totalAmount,
      paymentMethod,
      paymentStatus:
        paymentMethod === "EasyPaisa"
          ? "Awaiting Verification"
          : "Pending",
      paymentScreenshot:
        paymentMethod === "EasyPaisa" ? paymentScreenshot.trim() : "",
    });

    res.status(201).json({
      message: "Order placed successfully.",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error);

    res.status(500).json({
      message: "Unable to place order.",
    });
  }
};

// Get all orders (Admin)
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update order status (Admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    const allowedOrderStatuses = [
      "Pending",
      "Confirmed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    const allowedPaymentStatuses = [
      "Pending",
      "Awaiting Verification",
      "Paid",
      "Failed",
    ];

    const updates = {};

    if (orderStatus !== undefined) {
      if (!allowedOrderStatuses.includes(orderStatus)) {
        return res.status(400).json({
          message: "Invalid order status.",
        });
      }

      updates.orderStatus = orderStatus;
    }

    if (paymentStatus !== undefined) {
      if (!allowedPaymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({
          message: "Invalid payment status.",
        });
      }

      updates.paymentStatus = paymentStatus;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid status provided.",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    res.status(200).json({
      message: "Order updated successfully.",
      order,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
};
