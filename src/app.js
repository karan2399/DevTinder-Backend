const express = require("express");
const { adminAuth } = require("./adminAuth");

const app = express();

app.use("/admin", adminAuth);

app.get("/admin", (req, res) => {
  // try {
  throw new Error("adsasdasd");
  // } catch (err) {
  //   res.status(500).send("Error handled");
  // }
});

app.use("/", (err, req, res, next) => {
  if (err) {
    res.status(500).send("Error Handlded " + err);
  }
});

app.listen(3000, () => {
  console.log("Server Listening on 3000...");
});
