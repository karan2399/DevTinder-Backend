require("dotenv").config();
const express = require("express");
const { adminAuth } = require("./middlewares/adminAuth");
const connectDB = require("./config/database");

const app = express();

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
