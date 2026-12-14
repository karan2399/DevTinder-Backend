require("dotenv").config();
const express = require("express");
const { adminAuth } = require("./middlewares/adminAuth");
const connectDB = require("./config/database");
const User = require("./models/user");

const app = express();

app.use(express.json());

app.post("/signup", async (req, res, next) => {
  const obj = req.body;
  const user = new User(obj);

  try {
    await user.save();
    res.send("User Added Succesfully.");
  } catch (err) {
    res.status(400).send("Some Error Occurred.." + err);
  }
});

// Get All Users
app.get("/feed", async (req, res, next) => {
  try {
    const users = await User.find({});
    if (users.length === 0) {
      res.status(404).send("Users list is empty");
    }
    res.send(users);
  } catch (err) {
    res.status(400).send("User List is Empty");
  }
});

// Get user by email
app.get("/user", async (req, res, next) => {
  try {
    const userEmail = req.body.emailId;
    const usersByEmail = await User.findOne({ emailId: userEmail });
    if (usersByEmail.length === 0) {
      res.status(404).send("User not found");
    }
    res.send(usersByEmail);
  } catch (err) {
    res.status(400).send("User not found");
  }
});

// Get user by ID
app.get("/user/:id", async (req, res, next) => {
  try {
    const userId = req.params["id"];
    const usersById = await User.findOne({ _id: userId });
    if (usersById.length === 0) {
      res.status(404).send("User not found");
    }
    res.send(usersById);
  } catch (err) {
    res.status(400).send("User not found");
  }
});

// Delete User By ID
app.delete("/user", async (req, res, next) => {
  const id = req.body.userId;
  try {
    await User.findByIdAndDelete({ _id: id });
    res.send("User Deleted");
  } catch (err) {
    res.status(400).send("Some error occcurred");
  }
});

// Update User By ID
app.patch("/user", async (req, res, next) => {
  const id = req.body.userId;
  try {
    await User.findOneAndUpdate({ _id: id }, req.body);
    res.send("User Updated");
  } catch (err) {
    res.status(400).send("Some error occcurred");
  }
});

// Update User By EmailID
app.patch("/userByEmail", async (req, res, next) => {
  const emailId = req.body.emailId;
  try {
    await User.findOneAndUpdate({ emailId: emailId }, req.body);
    res.send("User Updated");
  } catch (err) {
    res.status(400).send("Some error occcurred");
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
