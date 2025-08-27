const mangoose = require("mongoose");

const dbUrl =
  "mongodb+srv://Xtreme13:85VSdbEYhm501SKt@cluster0.j12nrlz.mongodb.net/DevTinder";
const connectDb = async () => {
  mangoose.connect(dbUrl);
};

module.exports = connectDb;
