const express = require("express");
const Authrouter = express(); // FIXED
const { userAuth } = require("../model/userAuth");
const User = require("../model/schema");
const { validation } = require("../utils/validation");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// signup
Authrouter.post("/signup", async (req, res) => {
  try {
    validation(req);
  } catch (error) {
    return res.status(400).send(error.message || "Validation Error");
  }

  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);
  const email = req.body.email;

  const checkExistence = await User.findOne({ email });

  if (checkExistence) {
    return res.status(400).json({ message: "email-Id already exists" });
  }

  const user = new User({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: hashedPassword,
    age: req.body.age,
    gender: req.body.gender,
  });

  try {
    await user.save();
    res.json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).send(error.message || "Internal Server Error");
  }
});

// login
Authrouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email });

    if (!user) {
      return res.status(404).send("User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).send("Invalid password");
    }

    const token = jwt.sign({ userId: user._id }, "Shankar108#");

    res.cookie("token", token, { httpOnly: true });
    res.send(user);
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).send("Internal Server Error");
  }
});

// logout
Authrouter.post("/logout", async (req, res) => {
  res.cookie("token", null, { expires: new Date(Date.now()) });
  res.send("logout successfully");
});

// me
Authrouter.get("/me", async (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const decoded = jwt.verify(token, "Shankar108#");
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.send(user);
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
});

module.exports = {
  Authrouter,
};
