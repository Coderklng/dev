import express from "express";
import nodeMailer from "nodemailer";
import juice from "juice";
import fs from "fs";
import jwt from "jsonwebtoken";
import model  from "./model/parrot.js";
const app = express();
const transport = nodeMailer.createTransport({
    service:"gmail",
    auth:{
        user:"kkartiksharma999@gmail.com",
        pass:"elvv oxwi lsoy ycmq",
    }
})
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.set('view engine','ejs');

app.get("/",(req,res)=>{
    res.render("form");
});

app.post("/request",async(req,res)=>{
  const data = new model({
    name:req.body.name,
    age:req.body.age,

  });

  const faith = data.save();
  res.status(201).send({
    message:"Database Data Inserted Succesfully",
    statusCode:200,
    faith,
  });
});
let htmlTemplate = fs.readFileSync("./public/index.html","UTF-8");
htmlTemplate = juice(htmlTemplate);
app.post("/submit",(req,res)=>{
  console.log(req.body);
 const mailOption = {
   from : "kkartiksharma999@gmail.com",
   to: req.body.email,
   subject:req.body.subject,
   text:req.body.email,
   html:htmlTemplate,
 };
 transport.sendMail(mailOption,(error,info)=>{
    if(error){
     res.send("Email operation failed" + error);
    }else{
     res.send("Mail Send");
    }
 });
});
app.patch("/update",async(req,res)=>{
 const data = await model.updateOne({name:"kartik"},{$set:{age:req.body.age}});
 res.status(201).send({
  message:"Updated Data",
  statusCode:201,
  data,
 });
});
const user = {
  name:"kartik",
  age:20
}
const secretKey = "login";

app.post("/web",(req,res)=>{
  jwt.sign({user},secretKey,{expiresIn:"2h"},(err,token)=>{
    if(err){
      res.status(401).send({
        message:"Invalid Token",
        statusCode:401,
        status:false,
      });
    }else{
      res.status(201).send({
        message:"Set Token",
        token:token,
        statusCode:201,
        status:true,
      });
    }
  });
});

const verifyToken = (req,res,next)=>{
  let bearer = req.headers['authorization'];
  if(typeof bearer !== "undefined"){
    let bearerHeader = bearer.split(" ");
    let token = bearerHeader[1];
    req.token = token;
    next();
  }else{
    res.status(501).send({
       statusCode:501,
       message:"Invalid Token",
       status:false,
    });
  }
}
app.post("/profile",verifyToken,(req,res)=>{
    jwt.verify(req.token,secretKey,(errMode,authData)=>{
      if(errMode){
        res.status(401).send({
         statusCode:401,
         message:"Invalid Token",
         status:false,
        });
      }else{
         res.status(201).send({
         statusCode:201,
         data:authData,
         message:"Profile Accessed",
         status:true,
        });
      }
    });  
});

app.listen(3800,()=>{
console.log('server listen port no 3800');
});