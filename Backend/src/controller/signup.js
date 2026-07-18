const express = require('express');
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../model/signup_model");



router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;
console.log(username);
console.log(email)
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({ message: "User created successfully", user: newUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

   

module.exports = router;
