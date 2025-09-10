const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
    required: true,
    validate(value) {
      if (!validator.isEmail(value)) {
        throw new Error("Email is not valid");
      }
    },
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  gender: {
    type: String,
    validate(value) {
      const arr = ["male", "female", "other"];
      if (!arr.includes(value)) {
        throw new Error("Gender not valid");
      }
    },
  },

  photoUrl: {
    type: String,
    default:
      "https://t4.ftcdn.net/jpg/15/55/40/81/240_F_1555408193_BAmsSxXroI8nvq8PkB3E4dbOGrOpTFPL.jpg",
  },

  about: {
    type: String,
  },
});

const User = mongoose.model("User", userSchema);
module.exports = User;
