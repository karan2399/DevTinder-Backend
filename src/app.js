const express = require("express");

const app = express();

app.get("/user", (req, res) => {
  console.log(req.query);

  res.send("Get User");
});

// ? b is optional, abc will work and ac will also work
app.get("/a{b}c", (req, res) => {
  res.send("Get User");
});

// ?  b can be n number of times, abc will work and abbc,abbbbbc will also work
app.get(/^\/ab+c$/, (req, res) => {
  res.send("Get User");
});

// ? anything can be there between ab and cd, abasdsaadadcd will work
app.get(/^\/ab.*cd$/, (req, res) => {
  res.send("Get User");
});

app.get("/user/:userId", (req, res) => {
  console.log(req.params);
  res.send("Get User");
});

app.post("/user", (req, res) => {
  res.send("Post User");
});

app.delete("/user", (req, res) => {
  res.send("Delete User");
});

app.put("/user", (req, res) => {
  res.send("Put User");
});

app.use("/test", (req, res) => {
  res.send("Test");
});

app.listen(3000, () => {
  console.log("Server Listening on 3000...");
});
