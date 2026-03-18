const mongoose = require('mongoose');
require('dotenv').config();

const connectDb = async () => {
    try{
        const conn = await mongoose.connect(process.env.mongoDbUrl);
        console.log('MongoDb connected successfully');
    }
    catch(err){
        console.log("connection failed");
    }
}

module.exports = connectDb;