const validator = require("validator");
const validation = (req) => {
  const { firstName, lastName, email, password } = req.body;
  if (!firstName || !lastName || !email || !password) {
    throw new Error("All fields are required");
  }
  if (typeof firstName !== "string" || typeof lastName !== "string") {
    throw new Error("First name and last name must be strings");
  }
  if (!validator.isEmail(email)) {
    throw new Error("Invalid email format");
  }
};

const ValidationForEdit = (req) => {
  const editable = [
    "firstName",
    "lastName",
    "age",
    "gender",
    "about",
    "photoUrl",
  ];
  return Object.keys(req).every((key) => editable.includes(key));
};

module.exports = { validation, ValidationForEdit };
