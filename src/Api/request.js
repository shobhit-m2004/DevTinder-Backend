const express = require("express");
const Reqrouter = express.Router();
const { userAuth } = require("../model/userAuth");
const ConnectionRequest = require("../model/ConnectionRequestSchema");

/**
 * Edge cases:
 * 1. If we send request once, don't send again
 * 2. Can't send request to itself
 * 3. If A sends to B, then B can't send to A
 * 4. Only "Ignored" and "Interested" allowed
 * even able to send request to random id that not exist in db
 */

Reqrouter.post(
  "/sendConnectionRequest/:status/:UserId",
  userAuth,
  async (req, res) => {
    const allowedStatus = ["Ignored", "Interested"];
    const status = req.params.status.trim();
    const fromUserId = req.user._id.toString();
    const toUserId = req.params.UserId.trim();

    try {
      if (!allowedStatus.includes(status)) {
        throw new Error("This status is not allowed");
      }

      if (fromUserId === toUserId) {
        throw new Error("Can't send request to itself");
      }

      // const isPresent = await ConnectionRequest.findOne({
      //   toUserId,
      //   fromUserId,
      // });
      // if (isPresent) {
      //   throw new Error("Request already sent");
      // }

      // // Check reverse request
      // const reversePresent = await ConnectionRequest.findOne({
      //   toUserId: fromUserId,
      //   fromUserId: toUserId,
      // });
      // if (reversePresent) {
      //   throw new Error("This user has already sent you a request");
      // }

      //Check if already sent

      // using logical operator

      const isPresent = await ConnectionRequest?.findOne({
        $or: [
          { toUserId: toUserId, fromUserId: fromUserId },
          { toUserId: fromUserId, fromUserId: toUserId },
        ],
      });
      if (isPresent) {
        throw new Error("Already request exist");
      }

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      await connectionRequest.save();

      res.json({
        message: `Connection request ${status} successfully`,
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

Reqrouter.post(
  "/requestReview/:status/:requestId",
  userAuth,
  async (req, res) => {
    try {
      const requestId = req.params.requestId.trim();
      const statusIwant = req.params.status.trim();

      const allowedStatus = ["Accepted", "Rejected"];
      if (!allowedStatus.includes(statusIwant)) {
        throw new Error("Status not allowed...");
      }

      const userPresent = await ConnectionRequest.findOne({
        fromUserId: requestId,
        toUserId: req.user._id,
        status: "Interested",
      });

      if (!userPresent) {
        throw new Error("No matching request found to update");
      }

      userPresent.status = statusIwant;
      await userPresent.save();

      res.send(`User request ${statusIwant} successfully`);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = {
  Reqrouter,
};
