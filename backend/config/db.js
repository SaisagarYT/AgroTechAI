const mongoose = require('mongoose');

const connectDB = async() =>{
    try{
        const db = await mongoose.connect(process.env.MONGODB_API_KEY);
        console.log("connection successfully");
    }
    catch(err){
        console.log("connection unsuccessfully");
    }
}

module.exports = connectDB;