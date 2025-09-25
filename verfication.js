import express from "express";
import nodeMailer from "nodemailer";
import session from "express-session";
import colors from "colors";
import MongooseModel from "./model/dbbase64.js";
import juice from "juice";
import fs from "fs";
import { title } from "process";
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.set('view engine','ejs');
app.get("/",(req,res)=>{
  res.render("login");
});
let date = new Date();
const transport = nodeMailer.createTransport({
    service:"gmail",
    auth:{
        user:"kkartiksharma999@gmail.com",
        pass:"elvv oxwi lsoy ycmq",
    }
   });
app.post("/login",async(req,res)=>{
   const {email,password} = req.body;
   const saveDatabase = new MongooseModel({
    email,
    password,
    date:date,
   });
   const setData =  await saveDatabase.save();
   if(!setData){
        res.status(401).send({
            statusCode:401,
            message:"Data Not Inserted Your Database",
        });

   }else {
        res.status(201).send({
            statusCode:201,
            data:setData,
            message:"Data  Inserted Your Database",
        });
   }   
});

app.get("/forgot",(req,res)=>{
    res.render("otp");
});

   let otpFind = Math.floor(Math.random()*999999);
app.post("/verify",(req,res)=>{
   const {otp} = req.body;
       console.log(otpFind);
    const MailOption = {
    from : "kkartiksharma999@gmail.com",
    to:otp,
    text:`OTP:${otpFind}`,
    subject:'OTP Verify',
   };
   transport.sendMail(MailOption,(err,data)=>{
    if(err){
        res.status(401).send({
        statusCode:401,
        message:"Error no Send Mail",     
        });
    }else{
        res.status(201).render('valid',{data});
    }
   });
});

app.post("/verify-otp",(req,res)=>{
   const huge = req.body.Validotp;
   console.log(huge);
   if(huge == otpFind){
       res.status(201).send({
         statusCode:201,
         messaqge:"Verification Succesfully",
       });
   }else{ 
       res.status(401).send({
         statusCode:401,
         messaqge:"Verification Error",
       });
   }
});

app.listen(5000,()=>{
 console.log(colors.bgYellow('Server listen port no 5000'));
});