const mongoose = require("mongoose");

function connectToDb(){
    mongoose.connect(process.env.MONGOOSE_URI).then(()=>{
        console.log("Server is connected to DB")
    }).catch((err)=>{
        console.log(`something went wrong ${err}`)
        process.exit(1)
    })
}

module.exports = connectToDb;