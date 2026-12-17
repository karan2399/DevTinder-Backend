const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");

const userRouter = express.Router();

// Get User Requests
userRouter.get("/user/requests", userAuth, async (req, res, next) => {
  try {
    const loggedInUser = req.user;

    const requestsFetched = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: "interested",
    }).populate("fromUserId", [
      "firstName",
      "lastName",
      "photoUrl",
      "age",
      "skills",
      "about",
    ]);

    if (!requestsFetched) {
      return res.status(404).json({
        requests: [],
        message: "No Requests Found",
      });
    }
    res.json({
      requests: requestsFetched,
    });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

module.exports = userRouter;
