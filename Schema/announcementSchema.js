const mongoose = require("mongoose");

let announcementSchema = mongoose.Schema({
    title:{
        type:String,
        required:[true,"Title is required"],
        minlength:[3,"Atleast 3 characters required"]
    },
    description:{
        type:String,
        required:[true,"Description is required"]
    },
    category:{
        type:String,
        required:[true,"Category is required"],
        enum:["Academics","Examinations","Placements","Events","General"]
    },
    department:{
        type:String,
        required:[true,"Department is required"]
    },
    postedBy:{
        type:String,
        required:[true,"Posted By is required"]
    },
    isPinned:{
        type:Boolean,
        default:false
    }

},{timestamps:true})

let announcementModel = mongoose.model("Announcements",announcementSchema);

module.exports = announcementModel;