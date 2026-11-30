const mongoose = require("mongoose");

const mongodb = ()=>{
    mongoose.connect("mongodb://localhost:27017/signin").then(()=>{
    console.log("mongodb sever connect succesfully...");
            
    }).catch(()=>{
    console.log("sever is not connect succesfully...");

    })

    const mongoScheme = mongoose.Schema({
        email :{
            type:String
        },
        password :{
            type:String
        },

    })

    const mongoModel = mongoose.model("login",mongoScheme);

    return mongoModel

}

module.exports = mongodb();

