require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const User = require("./models/user");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const { userAuth } = require("./middlewares/auth");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Signup API
app.post("/signup", async (req, res, next) => {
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
app.post("/login", async (req, res, next) => {
  try {
    const { emailId, password } = req.body;
    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("INVALID CREDENTIALS");
    }
    const isPwValid = await bcrypt.compare(password, user.password);
    if (isPwValid) {
      const eightDays = 8 * 24 * 60 * 60 * 1000;
      res.cookie(
        "token",
        jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
          expiresIn: "7d",
        }),
        { expires: new Date() + eightDays },
      );
      res.send("Login Successfull");
    } else {
      throw new Error("INVALID CREDENTIALS");
    }
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Profile API
app.get("/profile", userAuth, async (req, res, next) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("DB connected successfully ");
    app.listen(3000, () => {
      console.log("Server Listening on 3000...");
    });
  })
  .catch((err) => {
    console.log("DB connection failed " + err);
  });
