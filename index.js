const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userModel = require("./Schema/userSchema");
const announcementModel = require("./Schema/announcementSchema");

//Creating a server using express
const app = express();

app.use(express.json());


//ANNOUNCEMENT ENDPOINT

app.get("/announcements",async(req,res)=>{
    try{
        let data = await announcementModel.find();
        res.send(data);
    }
    catch(err){
        console.log(err);
        res.status(500).send({"message":"Error fetching announcements"});
    }
})


//REGISTER ENDPOINT

app.post("/register",async(req,res)=>{
    let userCred = req.body;

    try{
        let hpass = await bcrypt.hash(userCred.password,10);

        userCred.password = hpass;
        userCred.role = "student";

        let data = await userModel.create(userCred);

        res.status(201).send({"message":"Student Registered Successfully"});
    }
    catch(err){
        console.log(err);
        res.status(400).send({"message":"Registration Failed"});
    }
})


//LOGIN ENDPOINT

app.post("/login",async(req,res)=>{
    let userCred = req.body;

    try{
        let data = await userModel.findOne({email:userCred.email});

        if(!data){
            res.send({"message":"User not found"});
        }
        else{
            let success = await bcrypt.compare(userCred.password,data.password);

            if(success){
                let token = jwt.sign(
                    {
                        userId:data._id,
                        email:data.email,
                        role:data.role
                    },
                    "CampusConnect123",
                    {expiresIn:"1d"}
                );

                res.send({
                    "message":"User Login Success",
                    "Token":token
                });
            }
            else{
                res.send({"message":"Incorrect Password"});
            }
        }
    }
    catch(err){
        console.log(err);
        res.status(500).send({"message":"Login Failed"});
    }
})


//CONNECTING TO DATABASE

mongoose.connect("mongodb://localhost:27017/CampusConnect")
.then(()=>{
    console.log("Connected to Database");
})
.catch((err)=>{
    console.log(err);
})


//PORT CONNECTION

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})