// const express = require('express');
// const router = express.Router();
// const User = require("../model/signup_model");
// const bcrypt = require("bcrypt");
// const app = require('../app');
// const jwt = require("jsonwebtoken");
// router.post("/login", async(req,res)=>{
// try{
//     const {email,password} = req.body;
//     const user = await User.findOne({email});
//     if(!user){
    
//         return res.status(400).send("invalid email")

//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if(!isMatch){
//         return res.status(400).send("Invalid Email or Password");
//     }

// const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

// res.json({message:"Login successfully",token})

// }
// catch(err){
//     console.log(err);
// }

// })

// module.exports = router;

const express = require('express');
const router = express.Router();
const User = require("../model/signup_model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/login", async(req,res)=>{
  try{
    // Changed email to username
    const { username, password } = req.body;
    
    // Search by username
    const user = await User.findOne({ username });
    
    if(!user){
        return res.status(400).send("Invalid username");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(400).send("Invalid Username or Password");
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ message: "Login successfully", token });
  }
  catch(err){
    console.log(err);
    res.status(500).send("Server error");
  }
})

module.exports = router;