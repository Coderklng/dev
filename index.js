import express from "express";
import colors from "colors";
import nodeMailer from "nodemailer";
import juice  from "juice";
import cors from "cors";
import fs from "fs";
import { usersInfo, ipChecker, GetData, DeleteJsonData, fullData, Fusion, updateDataApi, deleteDataApi, AllGettingData, AcessData } from "./controller/control.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(ipChecker)
const transport = nodeMailer.createTransport({
   service:"gmail",
   auth:{
      user:"kkartiksharma999@gmail.com",
      pass:"elvv oxwi lsoy ycmq",
   }
});
app.get("/", usersInfo);
app.set('view engine', 'ejs');
app.get("/user/:name", (req, res) => {
   let userData = req.params.name;
   res.send(`This is ${userData} Profile Page Please visit this Website`);
});
app.get("/api", GetData);
app.post("/delete/:id", DeleteJsonData);
app.get("/user", fullData);
app.get("/king",Fusion);
app.patch("/update",updateDataApi);
app.delete("/delete/:id",deleteDataApi);
app.get("/fetch/:id",AllGettingData);
app.get("/access",AcessData);
app.get("/form",(req,res)=>{
  res.render('form.ejs');
});
let htmlTemplate = fs.readFileSync("./public/index.html","UTF-8");
htmlTemplate = juice(htmlTemplate);
app.post("/submit",(req,res)=>{
  console.log(req.body);
  const mailOption = {
   from:"kkartiksharma999@gmail.com",
   to:req.body.email,
   subject:req.body.subject,
   text:req.body.email,
   html:htmlTemplate,
  };
  transport.sendMail(mailOption,(err,info)=>{
   if(err){
      res.send("Email operation failed try again");
   }else{
      res.send("Mail send");
   }
  });
});
app.use((req, res, next) => {
   res.render("404");
   next();
});

app.listen(8080, () => {
   console.log(colors.cyan("Server listen port no 8080"));
});