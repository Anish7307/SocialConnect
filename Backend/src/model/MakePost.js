const express = require('express');
const router = express.Router();
const postmodel = require('../model/post');
const AuthMiddleware = require('../controller/protected');
const user = require("./signup_model")


router.post('/post', AuthMiddleware, async (req, res) => {
    try {
        const post = new postmodel({
            content: req.body.content,
            user: req.user.id // This comes from AuthMiddleware
        });
        await post.save();
        res.json({ message: "Post created successfully", post });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

router.put('/post/:id', AuthMiddleware, async (req, res) => {
    try {
        const post = await postmodel.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { content: req.body.content },
            { new: true }
        );
        if (!post) return res.status(404).send("Post not found or not yours");
        res.json({ message: "Post updated successfully", post });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

router.delete('/post/:id', AuthMiddleware, async (req, res) => {
  try {
    const post = await postmodel.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!post) return res.status(404).send("Post not found or not yours");
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Fixed Like Route
router.post('/post/:id/like', AuthMiddleware, async (req, res) => {
    try {
        const post = await postmodel.findById(req.params.id);
        const userId = req.user.id; // Corrected: Using the user's ID

        if (!post.likes.includes(userId)) {
            post.likes.push(userId);
            // Optional: Remove from dislikes if they liked it
            post.dislikes = post.dislikes.filter(id => id.toString() !== userId);
        } else {
            // Toggle: If already liked, unlike it
            post.likes = post.likes.filter(id => id.toString() !== userId);
        }

        await post.save();
        res.json({ message: "Like updated", likes: post.likes.length, dislikes: post.dislikes.length });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Fixed Dislike Route
router.post('/post/:id/dislike', AuthMiddleware, async (req, res) => {
    try {
        const post = await postmodel.findById(req.params.id);
        const userId = req.user.id; // Corrected: Using the user's ID

        if (!post.dislikes.includes(userId)) {
            post.dislikes.push(userId);
            // Optional: Remove from likes if they disliked it
            post.likes = post.likes.filter(id => id.toString() !== userId);
        } else {
            // Toggle: If already disliked, remove dislike
            post.dislikes = post.dislikes.filter(id => id.toString() !== userId);
        }

        await post.save();
        res.json({ message: "Dislike updated", dislikes: post.dislikes.length, likes: post.likes.length });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// router.post('/post', AuthMiddleware, async (req, res) => {
   
//     try {
//         const post = new postmodel({
//             content: req.body.content,
//             user: req.user.id
//         })

//         await post.save();
//         res.json({ messsage: "post created successfully", Post: post })
//     }
//     catch (err) {
//         res.status(500).send(err.message);
//     }

// });

// router.put('/post/:id', AuthMiddleware, async(req, res) => {
//     try {
//         const post = await postmodel.findOneAndUpdate(
//             { _id: req.params.id, user: req.user.id },
//             { content: req.body.content },
//             { new: true }
//         );
//         if (!post) return res.status(404).send("Post not found or not yours");
//         res.json({ message: "Post updated successfully", post });
//     }
//     catch (err) {
//         res.status(500).send(err.message);
//     }


// });

// router.delete('/post/:id', AuthMiddleware, async (req, res) => {
//   try {
//     const post = await postmodel.findOneAndDelete({ _id: req.params.id, user: req.user.id });
//     if (!post) return res.status(404).send("Post not found or not yours");
//     res.json({ message: "Post deleted successfully" });
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });


// router.post('/:id/like', AuthMiddleware,async(req,res)=>{
//     try{
//         const post = await postmodel.findById(req.params.id);
//          const like = post.likes.filter(u => u.toString() !== req.params.id );
//    if(!post.likes.includes(req.params.id)){
//     post.likes.push(req.params.id);
//     await post.save();
//     res.json({message:"post liked",likes:post.likes.length});
//    }
// }
// catch(err){
//  res.status(500).json({error:err.message});
//         }
// });


// router.post('/:id/dislike',AuthMiddleware, async(req,res)=>{
//     try{
//         const post = await postmodel.findById(req.params.id);
//         const dislike = post.dislikes.filter(u=>u.toString() !== req.params.id);
//         if(!post.dislikes.includes(req.params.id)){
//             post.dislikes.push(req.params.id);
//         await post.save()
//         res.json({message:"post disliked", dislikes:post.dislikes.length})
//         }
//     }
//     catch(err){
//         res.status(500).json({error:err.message});
//     }
// })


module.exports = router;