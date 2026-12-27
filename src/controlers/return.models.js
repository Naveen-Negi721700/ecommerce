
import mongoose from "mongoose";

import Return from "../models/return.model.js";
import Order from "../models/order.model.js";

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


// 4. Update Return Request (Admin)
const updateReturnRequest = async (req, res) => {
  try {
    const { returnId } = req.params;

    const {
      status,
      adminNote,
      refundAmount,
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(returnId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid return request ID",
      });
    }

    const allowedStatuses = [
      "Approved",
      "Rejected",
      "Completed",
    ];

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

    // Validate status transition
    if (returnRequest.status === "Pending") {
      if (!["Approved", "Rejected"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Pending request must be approved or rejected first",
        });
      }
    } else if (returnRequest.status === "Approved") {
      if (status !== "Completed") {
        return res.status(400).json({
          success: false,
          message: "Approved request can only be completed",
        });
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "This return request is already closed",
      });
    }

    // Validate refund amount
    if (refundAmount !== undefined) {
      if (
        typeof refundAmount !== "number" ||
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

    // Complete only after the actual refund is confirmed
    if (status === "Completed") {
      returnRequest.processedAt = new Date();

      const order = await Order.findById(returnRequest.order);

      if (order) {
        order.status = "Returned";

        order.trackingHistory.push({
          status: "Returned",
          message: "Return and refund process completed",
          updatedAt: new Date(),
          updatedBy: req.user._id,
        });

        await order.save();
      }
    }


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
};const getReturnById = async (req, res) => {
  try {
    const { returnId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(returnId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid return ID",
      });
    }

    const returnRequest = await Return.findById(returnId)
      .populate("order")
      .populate("user", "name email")
      .populate("items.product", "name images price")
      .populate("statusHistory.updatedBy", "name");

    if (!returnRequest) {
      return res.status(404).json({
        success: false,
        message: "Return request not found",
      });
    }

    const isOwner =
      returnRequest.user._id.toString() === req.user._id.toString();

    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view this return request",
      });
    }

    return res.status(200).json({
      success: true,
      data: returnRequest,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 5. Cancel Pending Return Request (Customer)
const cancelReturnRequest = async (req, res) => {
  try {
    const { returnId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(returnId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid return ID",
      });
    }

    const returnRequest = await Return.findOne({
      _id: returnId,
      user: req.user._id,
    });

    if (!returnRequest) {
      return res.status(404).json({
        success: false,
        message: "Return request not found",
      });
    }

    if (returnRequest.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending requests can be cancelled",
      });
    }

    returnRequest.status = "Cancelled";

    addHistory(
      returnRequest,
      "Cancelled",
      "Return request cancelled by customer",
      req.user._id
    );

    await returnRequest.save();

    return res.status(200).json({
      success: true,
      message: "Return request cancelled successfully",
      data: returnRequest,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  



export {
  createReturnRequest,
  getMyReturnRequests,
  getAllReturnRequests,
  updateReturnRequest,
};
