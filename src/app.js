require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const User = require("./models/user");

const app = express();

app.use(express.json());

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
    console.log(user.password);
    const isPwValid = await bcrypt.compare(password, user.password);
    if (isPwValid) {
      res.send("Login Successfull");
    } else {
      throw new Error("INVALID CREDENTIALS");
    }
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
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
app.patch("/user/:id", async (req, res, next) => {
  const id = req.params?.id;
  const data = req.body;

  try {
    const IS_ALLOWED_FIELDS = ["photoUrl", "skills", "gender", "about"];
    const isUpdateAllowed = Object.keys(data).every((k) =>
      IS_ALLOWED_FIELDS.includes(k),
    );

    if (!isUpdateAllowed) {
      throw new Error("Update Not Allowed");
    }

    if (data?.skills?.length > 10) {
      throw new Error("Skills cannot be more than 10");
    }

    await User.findOneAndUpdate({ _id: id }, data);
    res.send("User Updated");
  } catch (err) {
    res.status(400).send("Some error occcurred : " + err.message);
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
