const express = require("express");
const bcrypt = require("bcrypt");
const validateSignUpData = require("../utils/validation");
const User = require("../models/user");
const { userAuth } = require("../middlewares/auth");
const authRouter = express.Router();

// Signup API
authRouter.post("/signup", async (req, res, next) => {
  try {
    validateSignUpData(req.body);

    const { firstName, lastName, emailId, password } = req.body;
    const hashedPw = await bcrypt.hash(password, 10);
    const user = new User({
      firstName: firstName,
      lastName: lastName,
      emailId: emailId,
      password: hashedPw,
    });

    await user.save();
    res.send("User Added Succesfully.");
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Login API
authRouter.post("/login", async (req, res, next) => {
  try {
    const { emailId, password } = req.body;
    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("INVALID CREDENTIALS");
    }
    const isPwValid = await user.validatePassword(password);
    console.log(isPwValid);
    if (isPwValid) {
      const token = await user.getJWT();
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
      res.send("Login Successfull");
    } else {
      throw new Error("INVALID CREDENTIALS");
    }
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Change Password API

authRouter.patch("/changePassword", userAuth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      throw new Error("Both old and new passwords are required");
    }
    const isOldPasswordTrue = await bcrypt.compare(
      oldPassword,
      req.user.password,
    );

    if (!isOldPasswordTrue) {
      throw new Error("INVALID CREDENTIALS");
    }

    if (oldPassword === newPassword) {
      throw new Error("New password must be different from the old password");
    }

    const loggedInUser = req.user;
    loggedInUser.password = await bcrypt.hash(newPassword, 10);
    await loggedInUser.save();
    res.send("Password Changed Succesfully");
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Logout API
authRouter.post("/logout", async (req, res) => {
  res.cookie("token", null, { expires: new Date(Date.now()) });
  res.send("Logout Succesfull");
});

module.exports = authRouter;
