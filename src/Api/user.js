const express = require("express");
const userRouter = express();
const { userAuth } = require("../model/userAuth");
const ConnectionRequest = require("../model/ConnectionRequestSchema");
const User = require("../model/schema");

/**
 * i want to crete api that give me all connection request that i get
 * 1) the request send to loggin use mean touserId=loggin user
 * 2) status must be Interested
 * 3) if thse two these request send to me
 */
const SAFE_DATA = "firstName lastName photoUrl gender age";

userRouter.get("/Requests", userAuth, async (req, res) => {
  try {
    const loginUserId = req.user._id;

    const data = await ConnectionRequest.find({
      toUserId: loginUserId,
      status: "Interested",
    }).populate("fromUserId", ["firstName", "lastName", "gender", "age"]);

    res.json({ message: "We got list of users successfully", data });
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

userRouter.get("/myConnections", userAuth, async (req, res) => {
  /**
   * to get my connections
   * i have to design api to get all having
   * accepted state
   * and toUserId=logging id
   * possible i send request and get accepted
   */
  try {
    const loggingUser = req.user._id;
    const data = await ConnectionRequest.find({
      toUserId: loggingUser,
      status: "Accepted",
    }).populate("fromUserId", [
      "firstName",
      "lastName",
      "gender",
      "age",
      "about",
      "photoUrl",
    ]);
    const data2 = await ConnectionRequest.find({
      fromUserId: loggingUser,
      status: "Accepted",
    }).populate("toUserId", [
      "firstName",
      "lastName",
      "gender",
      "age",
      "about",
      "photoUrl",
    ]);
    if (!data && !data2) {
      throw new Error("You don't have connections");
    }

    res.json({ message: "your connections", data, data2 });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

userRouter.get("/feed", userAuth, async (req, res) => {
  // mujse kon se card dikhe
  // jinhe mene request nhi bheji
  // or meri bhi na dikhe
  // already connection not seen

  try {
    // pagination;
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;
    const skip = (page - 1) * limit;

    const loggingUser = req.user;

    const ConnectionRequests = await ConnectionRequest.find({
      $or: [{ fromUserId: loggingUser._id }, { toUserId: loggingUser._id }],
    }).select("fromUserId toUserId");

    const hideUserFromFeed = new Set();
    ConnectionRequests.forEach((req) => {
      hideUserFromFeed.add(req.fromUserId.toString());
      hideUserFromFeed.add(req.toUserId.toString());
    });

    // ab jo user inme nhi hai unko manga lege sare user to hamare users me rakhe hai

    const user = await User.find({
      $and: [
        { _id: { $nin: Array.from(hideUserFromFeed) } },
        { _id: { $ne: loggingUser._id } },
      ],
    })
      .select(SAFE_DATA)
      .skip(skip)
      .limit(limit);
    res.send(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = {
  userRouter,
};
