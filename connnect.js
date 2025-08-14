// const mongoose= require("mongoose");

// async function connectToMongoDB(url) {

//     return mongoose.connect(url);
    
// }

// module.exports=connectToMongoDB;



const connectToMongoDB = require("./connect");

connectToMongoDB("mongodb://localhost:27017/short-iddd")
  .then(() => console.log("MONGODB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));
