const express = require("express");
const router = express.Router()

const jwt = require("jsonwebtoken");



function AuthMiddleware(req,res,next){
   const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

    if(!token){
        return res.status(404).send("token required");
    }
try{
    const decode = jwt.verify(token,process.env.JWT_SECRET);
    req.user = {id:decode.id, username:decode.username};
    next()
}
catch(err){
    return res.status(401).send("Invalid Token");
}
}

module.exports = AuthMiddleware;
