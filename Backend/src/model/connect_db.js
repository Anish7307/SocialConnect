// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// dotenv.config();


// async function connectDB(){
//     try{
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("connected to db");
//     }
//     catch(err){
//         console.log(err);
//     }
     

// }

// module.exports = connectDB;
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
