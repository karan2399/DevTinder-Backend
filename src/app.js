require("dotenv").config();
const express = require("express");
const { adminAuth } = require("./middlewares/adminAuth");
const connectDB = require("./config/database");
const User = require("./models/user");

const app = express();

app.post("/signup", async (req, res, next) => {
  const user = new User({
    firstName: "Karan",
    lastName: "Patel",
    emailId: "karan2399@gmail.com",
    password: "12345",
    gender: "M",
  });

  try {
    await user.save();
    res.send("User Added Succesfully.");
  } catch (err) {
    res.status(400).send("Some Error Occurred..");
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
