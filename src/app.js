const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const connectDb = require("./config/database");
const { Authrouter } = require("./Api/auth");
const { Profrouter } = require("./Api/profile");
const { Reqrouter } = require("./Api/request");
const { userRouter } = require("./Api/user");
const cors = require("cors");

// Middleware to parse incoming JSON data from the request body
app.use(
  cors({
    origin: "http://localhost:5173", // frontent url // this is just whitelisting of frontent url
    credentials: true,
  })
);
app.use(express.json());
// Middleware to parse cookies from the request headers
// If this is not used, `req.cookies` will be undefined
app.use(cookieParser());

app.use(Authrouter);
app.use(Profrouter);
app.use(Reqrouter);
app.use(userRouter);

// app.patch("/user", async (req, res) => {
//   const userId = req.body._id;
//   const updateData = req.body;

//   try {
//     // Update user by ID with validation
//     const user = await User.findByIdAndUpdate(userId, updateData, {
//       runValidators: true,
//     });
//     res.send("User updated successfully");
//   } catch (error) {
//     console.error("Error updating user:", error);
//     res.status(500).send("Internal Server Error");
//   }
// });

// // Get user by ID
// app.get("/user", async (req, res) => {
//   const ID = req.body._id;

//   try {
//     const user = await User.findById(ID);
//     if (!user) {
//       res.status(404).send("User not found");
//     } else {
//       res.send(user);
//     }
//   } catch (error) {
//     console.error("Error fetching user by ID:", error);
//     res.status(500).send("Internal Server Error");
//   }
// });

// Database connection and server startup
connectDb()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
