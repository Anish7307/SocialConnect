const express = require('express');
const router = express.Router();
const Authmiddleware = require("../src/controller/protected");
const Post = require('../src/model/post');
const cors = require('cors');
const app = require('./app');
router.use(cors());


router.get("",Authmiddleware,async(req,res)=>{
   
    try{
        const post = await Post.find({user:req.user.id});
        res.json(post);

    }
    catch(err){
        res.status(500).send(err.message);
    }
    
})



module.exports=router;
