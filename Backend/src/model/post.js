
const mongoose = require("mongoose");
const postSchema = new mongoose.Schema({
    content: {type: String, required: true },
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
    likes:[{type: mongoose.Schema.Types.ObjectId, ref:'User'}],
    dislikes:[{type: mongoose.Schema.Types.ObjectId, ref:'User'}],
comments: [
    {
      text: { type: String, required: true },
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      createdAt: { type: Date, default: Date.now }
    }
  ]


},
    { timestamps: true });
const post = mongoose.model('post', postSchema);

module.exports = post;
