
import mongoose from "mongoose";

import Return from "../models/return.model.js";
import Order from "../models/order.model.js";

// 1. Create a return request
const createReturnRequest = async (req, res) => {
  try {
    const { orderId, reason, description } = req.body;

    if (!orderId || !reason) {
      return res.status(400).json({
        success: false,
        message: "Order ID and return reason are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Customer can only return their own order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You cannot return someone else's order",
      });
    }

    // Only delivered orders can be returned
    if (order.status !== "Delivered") {
      return res.status(400).json({
        success: false,
        message: "Only delivered orders can be returned",
      });
    }

    // Allow returns within 7 days of delivery
    const deliveryEntry = order.trackingHistory?.findLast(
      (entry) => entry.status === "Delivered"
    );

    const deliveryDate = deliveryEntry?.updatedAt;

    if (
      deliveryDate &&
      Date.now() - new Date(deliveryDate).getTime() >
        7 * 24 * 60 * 60 * 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "The 7-day return period has expired",
      });
    }

    const existingRequest = await Return.findOne({
      order: orderId,
    });

    if (existingRequest) {
      return res.status(409).json({
        success: false,
        message: "A return request already exists for this order",
      });
    }

    const returnRequest = await Return.create({
      order: orderId,
      user: req.user._id,
      reason,
      description,
      refundAmount: order.totalAmount,
    });

    return res.status(201).json({
      success: true,
      message: "Return request created successfully",
      data: returnRequest,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 2. Get logged-in user's return requests
const getMyReturnRequests = async (req, res) => {
  try {
    const returns = await Return.find({
      user: req.user._id,
    })
      .populate("order")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: returns.length,
      data: returns,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 3. Get all return requests (Admin)
const getAllReturnRequests = async (req, res) => {
  try {
    const returns = await Return.find()
      .populate("user", "name email")
      .populate("order")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: returns.length,
      data: returns,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 4. Update return request (Admin)
const updateReturnRequest = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { status, adminNote, refundAmount } = req.body;

    if (!mongoose.Types.ObjectId.isValid(returnId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid return request ID",
      });
    }

    const allowedStatuses = ["Approved", "Rejected", "Completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid return status",
      });
    }

    const returnRequest = await Return.findById(returnId);

    if (!returnRequest) {
      return res.status(404).json({
        success: false,
        message: "Return request not found",
      });
    }

    // Validate status transitions
    if (
      returnRequest.status === "Pending" &&
      !["Approved", "Rejected"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "A pending request must first be approved or rejected",
      });
    }

    if (
      returnRequest.status === "Approved" &&
      status !== "Completed"
    ) {
      return res.status(400).json({
        success: false,
        message: "An approved request can only be marked Completed",
      });
    }

    if (
      ["Rejected", "Completed"].includes(returnRequest.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "This return request has already been closed",
      });
    }

    if (refundAmount !== undefined) {
      if (
        !Number.isFinite(refundAmount) ||
        refundAmount < 0 ||
        refundAmount > returnRequest.refundAmount
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid refund amount",
        });
      }

      returnRequest.refundAmount = refundAmount;
    }

    returnRequest.status = status;

    if (adminNote !== undefined) {
      returnRequest.adminNote = adminNote;
    }

    if (status === "Completed") {
      returnRequest.processedAt = new Date();

      // Mark the order as returned after refund processing
      const order = await Order.findById(returnRequest.order);

      if (order) {
        order.status = "Returned";
        await order.save();
      }
    }

    await returnRequest.save();

    return res.status(200).json({
      success: true,
      message: "Return request updated successfully",
      data: returnRequest,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export {
  createReturnRequest,
  getMyReturnRequests,
  getAllReturnRequests,
  updateReturnRequest,
};
