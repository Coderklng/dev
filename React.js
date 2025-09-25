import express from "express";
import nodeMailer from "nodemailer";
import colors from "colors";
import cors from "cors";
import cookiePareser from "cookie-parser";
import session from "express-session";
import MongooseModel from "./model/dbbase64.js";
const app = express();
app.use(express.json());
app.use(cors({
  origin:"http://localhost:5173",
}));
app.use(express.urlencoded({extended:false}));
app.get("/",(req,res)=>{
  res.send("Hello Server");
});

app.post("/add-data",async(req,res)=>{
  console.log(req.body);
  const {email,password} = req.body;
  let Database = new MongooseModel({
    email,
    password
  });
  let hire = await Database.save();
  console.log(hire);
  res.status(201).send({
   message:"Database Data Added Succesfully",
   statusCode:201,
  });
});

app.get("/get-data",async(re,res)=>{
   let data  = await MongooseModel.find();
   console.log(data);
   res.status(201).send({
     statusCode:201,
     message:"Getting Api Data",
     data:data,
   });
   return data;
});

app.delete("/delete/:id",async(req,res)=>{
  let id = req.params.id;
  let deleteItem = await MongooseModel.findByIdAndDelete(id);
  res.status(201).send({
   status:true,
   message:"Deleted Data Succesfully",
   data:deleteItem,
  });
});

app.listen(52000,(req,res)=>{
  console.log(colors.red("Server listen port no 52000"));
});