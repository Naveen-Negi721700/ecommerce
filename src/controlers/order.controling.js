
import mongoose from "mongoose";
import Order from "../models/order.model.js";

// Get order tracking details
const getOrderTracking = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    const order = await Order.findById(orderId)
      .select(
        "user status trackingNumber courierName trackingHistory items totalAmount createdAt"
      );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Customers can only track their own orders
    const isAdmin = req.user.role === "admin";
    const isOwner = order.user.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to track this order",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order tracking details fetched successfully",
      data: order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Update order tracking (Admin only)
const updateOrderTracking = async (req, res) => {
  try {
    const { orderId } = req.params;

    const {
      status,
      message,
      trackingNumber,
      courierName,
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    const allowedStatuses = [
      "Order Placed",
      "Processing",
      "Shipped",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
      "Returned",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Prevent updates to completed or cancelled orders
    if (["Delivered", "Cancelled", "Returned"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot update an order with status ${order.status}`,
      });
    }

    order.status = status;

    if (trackingNumber !== undefined) {
      order.trackingNumber = trackingNumber;
    }

    if (courierName !== undefined) {
      order.courierName = courierName;
    }

    // Add tracking history
    order.trackingHistory.push({
      status,
      message: message || `Order status updated to ${status}`,
      updatedAt: new Date(),
      updatedBy: req.user._id,
    });

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order tracking updated successfully",
      data: order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export {
  getOrderTracking,
  updateOrderTracking,
};
