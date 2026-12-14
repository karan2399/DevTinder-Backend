const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(
    "mongodb+srv://karan2399_db_user:2VUWhHkhktxL7jjr@namastenode.ipfixwz.mongodb.net/devTinder",
  );
}

module.exports = connectDB;
