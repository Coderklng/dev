import express, { response } from "express";
import session from "express-session";
import fs from "fs";
import jwt from "jsonwebtoken";
import nodeMailer from "nodemailer";
import ejs from "ejs";
import cookiePareser from "cookie-parser";
import { createSecretKey, verify } from "crypto";
import StudentModel from "./model/parrot.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(session({
  secret:"login",
}));
app.set('view engine','ejs');
app.use(cookiePareser());
app.post("/cookie",(req,res)=>{
  res.setHeader('Set-Cookie',"name=kartiksharma@gmail.com");
});

app.get("/",(req,res)=>{
  req.session.data = req.query;
  let data = req.session.data;
   res.send({
    seesionData:data,
    status:201,
    flag:"Green",
   });
});
app.get("/get-cookie",(req,res)=>{
    let cookieServer = req.get("cookie");
    res.send({
        show:cookieServer,
        response:true,
    })
});

app.get("/data",(req,res)=>{
   res.status(201).render("form");
});

app.post("/signup",async(req,res)=>{
    let dataStorage = new StudentModel({
        userName:req.body.username,
        email:req.body.email,
        password:req.body.password,
        address:req.body.address,
    });
    let famous = await dataStorage.save();
    res.status(201).send({
      stausCode:201,
      response:true,
      data:famous,
      message:"Your Data Saved on MongoDB Database",
    });
});

app.get("/god",(req,res)=>{
  res.render("login");
});
const secretKey = "login";

app.post("/login",async(req,res)=>{
  const {email,password} = req.body;
  let verifyEmail = await StudentModel.findOne({email});
   if(!verifyEmail){
      res.status(401).send({
      message:"Email Not found",
      statusCode:401,
      });
   }
   if(verifyEmail.password !== password){
      res.status(401).send({
       message:"Password wrong",
       statusCode:401,
      });
   }else{
    res.status(201).send({
        message:"Login Succesfully",
        statusCode:201,
    });
   }
//    if(verifyAuthenticateUser){
//       res.status(201).send({
//         user:"Verified Authetic User",
//         statusCode:201,
//       });
//    }else{
//      res.status(401).send({
//      user:"Not Verified",
//      statusCode:401, 
//      });
//    }
// jwt.sign(userCredentials,secretKey,{expiresIn:"24h"},(error,token)=>{
//    if(error){
//     res.status(401).send({
//      message:"No Generate Token",
//      stausCode:401,
//     });
//     console.log(req.body.stausCode);
//    }else{
//     res.status(201).send({
//     verify:token,
//     message:"Token Generated Succesfully",
//     });
//    }
//   });
// });
// const verifyToken = (req,res,next)=>{
//   let bearer = req.headers['authorization'];
//   if(typeof bearer !== "undefined"){
//     let bearerHeader = bearer.split(" ");
//     let token = bearerHeader[1];
//     req.token = token;
//     res.cookie("access_token",token);
//     next();
//   }else{
//    res.status(201).send({
//     message:"Token Invalid",
//    });
//   } 
// }

// app.get("/verify",verifyToken,(req,res)=>{
//     jwt.verify(req.token,secretKey,(error,authData)=>{
//         if(error){
//             res.status(401).send({
//               message:"Invalid Token Please Check the Token",
//               statusCode:401,
//               response:false,
//             });
//         }else{
//           res.status(201).send({
//             message:"Profile Accesed",
//             data:authData,
//             stausCode:201,
//             response:true,
//           });
       
//         }
//     })
}); 

app.listen(9000,()=>{
 console.log("Server listen port no 9000");
}); 