const mongoose = require("mongoose");

const connectionRequestSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to the User collection
      required: true,
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: ["ignored", "interested", "accepted", "rejected", "pending"],
        message: `{VALUE} is not valid status`,
      },
    },
  },
  {
    timestamps: true,
  },
);

connectionRequestSchema.pre("save", function () {
  const connectReq = this;
  if (connectReq.fromUserId.equals(connectReq.toUserId)) {
    throw new Error("Cant Send Request to yourself");
  }
});
const ConnectionRequest = mongoose.model(
  "connectionRequest",
  connectionRequestSchema,
);
connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });
module.exports = ConnectionRequest;
