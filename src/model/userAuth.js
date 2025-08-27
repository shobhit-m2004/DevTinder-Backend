const jwt = require("jsonwebtoken");
const User = require("./schema");

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      throw new Error("Token not valid !!!!");
    }

    const decodeObj = await jwt.verify(token, "Shankar108#");
    const { userId } = decodeObj;

    const user = await User.findById(userId); // <-- await here
    if (!user) {
      throw new Error("user not found !!");
    }

    req.user = user;
    next();
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
};
module.exports = {
  userAuth,
};
