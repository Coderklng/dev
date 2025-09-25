import express from "express";
import juice from "juice";
import fs from "fs";
import nodeMailer from "nodemailer";
import colors from "colors";
const app = express();

app.get("/",(req,res)=>{
  res.send("Hello Server Connected Succesfully");
});


app.listen(4000,()=>{
    console.log(colors.blue("Server listen port no 4000"));
});