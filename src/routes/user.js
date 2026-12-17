const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");

const userRouter = express.Router();
const SAFE_USER_DATA = [
  "firstName",
  "lastName",
  "photoUrl",
  "age",
  "skills",
  "about",
];
// Get User Requests
userRouter.get("/user/requests", userAuth, async (req, res, next) => {
  try {
    const loggedInUser = req.user;

    const requestsFetched = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: "interested",
    }).populate("fromUserId", SAFE_USER_DATA);

    if (!requestsFetched) {
      return res.status(404).json({
        message: "No Requests Found",
      });
    }
    res.json({
      data: requestsFetched,
    });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

userRouter.get("/user/connections", userAuth, async (req, res, next) => {
  try {
    const loggedInUser = req.user;
    const approvedConnections = await ConnectionRequest.find({
      $or: [
        { toUserId: loggedInUser._id, status: "accepted" },
        { fromUserId: loggedInUser._id, status: "accepted" },
      ],
    })
      .populate("fromUserId", SAFE_USER_DATA)
      .populate("toUserId", SAFE_USER_DATA);

    if (!approvedConnections) {
      return res.status(400).send("No Connections Found");
    }
    const data = approvedConnections.map((row) => {
      if (row.fromUserId._id.equals(loggedInUser._id)) {
        return row.toUserId;
      }
      return row.fromUserId;
    });
    res.json({
      data,
    });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

module.exports = userRouter;
