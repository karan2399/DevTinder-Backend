const express = require("express");

const app = express();

app.use("/secret", (req, res) => {
  res.send("Secret");
});

app.use("/", (req, res) => {
  res.send("Hello");
});

app.listen(3000, () => {
  console.log("Server Listening on 3000...");
});
