const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://0808ds221005ies_db_user:7W8uR8eSVpnbLR8B@instaclon.ifzverr.mongodb.net/?appName=instaclon"
);

const likesSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const commentSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const postSchema = new mongoose.Schema({
  caption: String,
  image: String,
  likes: [likesSchema],
  comments: [commentSchema],
  uploadedBy: String,
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Post", postSchema);
