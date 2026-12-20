trackingNumber: {
  type: String,
  unique: true,
  sparse: true,
},

courierName: {
  type: String,
  default: "",
},

trackingHistory: [
  {
    status: {
      type: String,
      required: true,
      enum: [
        "Order Placed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
        "Returned",
      ],
    },

    message: {
      type: String,
      default: "",
    },

    updatedAt: {
      type: Date,
      default: Date.now,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
],