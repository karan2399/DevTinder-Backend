const express = require("express");
const { adminAuth } = require("./middlewares/adminAuth");

const app = express();

app.listen(3000, () => {
  console.log("Server Listening on 3000...");
});
