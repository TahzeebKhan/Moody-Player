const mongoose = require("mongoose")

function connectToDB(){
    mongoose.connect(process.env.Mongoose_URI)
    .then(()=>{
        console.log("Connected to DB.")
    })
    .catch((err)=>{
        console.error("Error Connecting to DB: ",err)
    })
}

module.exports = connectToDB