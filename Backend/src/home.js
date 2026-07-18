const express = require('express');
const router = express.Router();
const cors = require('cors');
router.use(cors());
const user =require("./model/signup_model")
const postModel = require("../src/model/post")

// router.get('/',async(req,res)=>{
//     try{
//         const post  = await postModel.find().populate('user',"username");
//         res.json(post);
//     }
//     catch(err){
//         res.status(404).send(err.message);
//     }
   
// });
router.get('/', async (req, res) => {
    try {
        // We add .populate('comments.user') to make sure the comment usernames show up!
        // We use .sort({ createdAt: -1 }) to show the newest posts first.
        const posts = await postModel.find()
            .populate('user', 'username')
            .populate('comments.user', 'username') 
            .sort({ createdAt: -1 });
            
        res.status(200).json(posts);
    } catch (err) {
        console.error("Error fetching posts:", err); // This will show you the exact error in your terminal
        res.status(500).json({ message: "Server error", error: err.message });
    }
});
module.exports = router;