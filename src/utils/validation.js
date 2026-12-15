function validateSignUpData(req) {
  if (!req.firstName || !req.lastName) {
    throw new Error("Name is not Valid");
  }
}

module.exports = { validateSignUpData };
