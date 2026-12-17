require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");

const cookieParser = require("cookie-parser");
const { userAuth } = require("./middlewares/auth");
const authRouter = require("./routes/auth");
const requestRouter = require("./routes/request");

const profileRouter = require("./routes/profile");
const userRouter = require("./routes/user");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);
// DB Connection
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
