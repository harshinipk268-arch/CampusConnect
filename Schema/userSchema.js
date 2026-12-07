const mongoose = require("mongoose");

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Atleast 3 characters required"]
    },
    rollNumber:{
        type:String,
        required:[true,"Roll Number is required"],
        unique:true
    },
    department:{
        type:String,
        required:[true,"Department is required"]
    },
    year:{
        type:Number,
        required:[true,"Year is required"],
        min:1,
        max:4
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Minimum 8 characters required"]
    },
    role:{
        type:String,
        default:"student",
        enum:["student","admin"]
    }

},{timestamps:true})

let userModel = mongoose.model("Users",userSchema);

module.exports = userModel;