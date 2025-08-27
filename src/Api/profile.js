const express = require("express");
const Profrouter = express();
const { userAuth } = require("../model/userAuth");
const { ValidationForEdit } = require("../utils/validation");

Profrouter.get("/profile/view", userAuth, async (req, res) => {
  // Use req.cookies to access cookies sent by the client
  // This is possible only if cookie-parser middleware is used
  // If not used, req.cookies will be undefined

  // Cookie is a way to store data on the client side
  // and send it back to the server with each request

  // Note: You must login first to set the cookie

  // const cookies = req.cookies;
  // //console.log("Cookies:", cookies);
  // const { token } = cookies;
  // if (!token) {
  //   return res.status(401).send("Unauthorized: No token found");
  // }

  try {
    // const decodedToken = jwt.verify(token, "Shankar108#");
    // const { userId } = decodedToken;
    // const user = await User.findById(userId);/
    const user = req.user;
    res.send(user);
  } catch (error) {
    console.error("Error fetching profile:", error);
    return res.status(500).send("Internal Server Error");
  }
});

Profrouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    const user = req.user;
    const data = req.body;

    if (!ValidationForEdit(data)) {
      return res.status(400).json({ error: "Updation not allowed" });
    }

    Object.keys(data).forEach((key) => {
      user[key] = data[key];
    });

    await user.save();

    res.json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// change passsword

module.exports = {
  Profrouter,
};
