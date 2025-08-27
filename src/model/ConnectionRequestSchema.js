const mongoose = require("mongoose");

const ConnectionRequestSchema = mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "FromUserId required"],
      ref: "User",
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,

      required: [true, "ToUserId required"],
      ref: "User",
    },
    status: {
      type: String,
      // allowed value
      enum: {
        values: ["Accepted", "Rejected", "Interested", "Ignored"],
        message: "{Value} is not a valid role",
      },
      required: [true, "Status required"],
    },
  },
  {
    timestamps: true,
  }
);

ConnectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });

const ConnectionRequest = mongoose.model(
  "ConnectionRequest",
  ConnectionRequestSchema
);
module.exports = ConnectionRequest;
