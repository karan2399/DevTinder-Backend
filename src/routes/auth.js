const express = require("express");
const bcrypt = require("bcrypt");
const validateSignUpData = require("../utils/validation");
const User = require("../models/user");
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
    const isPwValid = user.validatePassword(password);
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

module.exports = authRouter;
