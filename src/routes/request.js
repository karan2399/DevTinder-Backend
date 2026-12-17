const express = require("express");

const requestRouter = express.Router();
const User = require("../models/user");
const ConnectionRequest = require("../models/connectionRequest");
const { userAuth } = require("../middlewares/auth");

// request/send
requestRouter.post(
  "/request/send/:status/:userId",
  userAuth,
  async (req, res, next) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.userId;
      const status = req.params?.status;

      const allowedStatues = ["interested", "ignored"];
      if (!allowedStatues.includes(status)) {
        throw new Error(`${status} not allowed!`);
      }

      const toUser = await User.findOne({ _id: toUserId });
      if (!toUser) {
        throw new Error("Some Error Occured");
      }

      const cRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const isReqAlreadyExists = await ConnectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });
      if (isReqAlreadyExists) {
        throw new Error("Request Already exists");
      }

      await cRequest.save();
      res.send("Request Sent Successfully");
    } catch (err) {
      res.status(400).send("ERROR: " + err.message);
    }
  },
);

// request/reviewr
requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res, next) => {
    try {
      // 1.Validate Status -> It should be either accepted or rejected
      const isAllowedStatuses = ["accepted", "rejected"];
      const status = req.params.status;
      const reqId = req.params.requestId;
      const loggedInUser = req.user;

      if (!isAllowedStatuses.includes(status)) {
        return res.status(404).json({
          message: "Invalid Status",
        });
      }

      // 2. Validate toUserId is loggedin, status is interested
      const connectionReq = await ConnectionRequest.findOne({
        _id: reqId,
        toUserId: loggedInUser._id,
        status: "interested",
      });

      if (!connectionReq) {
        return res.status(404).json({
          message: "Connection Request Not Found",
        });
      }

      connectionReq.status = status;
      const connectionData = await connectionReq.save();
      res.json({
        message: `Request ${status} successfully`,
        data: connectionData,
      });
    } catch (err) {
      res.status(400).send("ERROR: " + err.message);
    }
  },
);

module.exports = requestRouter;
