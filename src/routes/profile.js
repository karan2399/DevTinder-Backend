const express = require("express");
const { userAuth } = require("../middlewares/auth");

const profileRouter = express.Router();

// Profile API
profileRouter.get("/profile/view", userAuth, async (req, res, next) => {
  try {
    const { emailId, firstName, lastName, age, skills, about } = req.user;
    res.send({
      emailId,
      firstName,
      lastName,
      age,
      skills,
      about,
    });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Update Profile
profileRouter.patch("/profile/edit", userAuth, async (req, res, next) => {
  try {
    const allowedFields = ["firstName", "lastName", "age", "about", "skills"];
    const isEditAllowed = Object.keys(req.body).every((field) =>
      allowedFields.includes(field),
    );

    if (!isEditAllowed) {
      throw new Error("Update not allowed!");
    }
    const loggedInUser = req.user;
    Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
    await loggedInUser.save();
    res.send(`${loggedInUser.firstName}, Your Profile was updated succesfully`);
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

module.exports = profileRouter;
