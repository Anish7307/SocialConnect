const express = require('express');
const app = express();
const Authmiddleware = require("../src/controller/protected");
const cors = require('cors');
app.use(cors());
const user = require('./model/signup_model')
const Post = require('../src/model/post');

const dotenv = require('dotenv');
const loginRouter = require('./controller/login');
const AuthMiddleware = require('./controller/protected');

dotenv.config();
app.use(express.json());

app.use('', require('./home'));
app.use('/profile',require('./profile'));
app.use('',require('../src/model/MakePost'));

app.use('', loginRouter);
app.use('', require('./controller/signup'));
app.use('',require('./comment'))

app.get("/search/:username", async(req,res)=>{
    try{
    const users = await user.findOne({username:new RegExp(req.params.username,"i")});
    if(!users){
        res.json({message:"User name dosen't exists"});
    }
    else{
        res.json(users);
    }}
    catch(err){
        res.status(500).json({message: err.message});
    }

} )

app.get("/search/:username/profile", async (req, res) => {
  try {
    // 1. Find the target user first (case-insensitive)
    const targetUser = await user.findOne({ 
      username: new RegExp(`^${req.params.username}$`, "i") 
    });

    // If no user is found, return an empty array
    if (!targetUser) {
      return res.json([]);
    }

    // 2. Find posts using the target user's ObjectId
    // .populate('user') ensures the frontend can read p.user.username
    const posts = await Post.find({ user: targetUser._id }).populate('user');
    
    res.json(posts);

  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post('/user/:id/follow', AuthMiddleware, async (req, res) => {
    try {
        if (req.user.id === req.params.id) {
            return res.status(400).json({ message: "You cannot follow yourself" });
        }

        const targetUser = await usermodel.findById(req.params.id);
        const currentUser = await usermodel.findById(req.user.id);

        if (!targetUser.followers.includes(req.user.id)) {
            // Follow
            await targetUser.updateOne({ $push: { followers: req.user.id } });
            await currentUser.updateOne({ $push: { following: req.params.id } });
            res.json({ message: "User followed successfully", isFollowing: true });
        } else {
            // Unfollow
            await targetUser.updateOne({ $pull: { followers: req.user.id } });
            await currentUser.updateOne({ $pull: { following: req.params.id } });
            res.json({ message: "User unfollowed successfully", isFollowing: false });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/post/:id/comment', AuthMiddleware, async (req, res) => {
    try {
        console.log("Looking for post ID:", req.params.id);
        
        // CHANGE THIS LINE: Use 'Post' instead of 'user'
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            console.log("Post not found in database.");
            return res.status(404).json({ error: "Post not found" });
        }

        post.comments.push({
            text: req.body.text,
            user: req.user.id
        });
        
        await post.save();
        res.json({ message: "Comment added", post });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = app;

