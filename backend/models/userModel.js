var mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://0808ds221005ies_db_user:7W8uR8eSVpnbLR8B@instaclon.ifzverr.mongodb.net/?appName=instaclon"
);

const followersSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  followers: [followersSchema],
  password: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
