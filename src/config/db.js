const mongoose = require("mongoose");


const connectDB = async()=>{

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log("not connect to mongoDB")
        
    }

}

module.exports= connectDB;