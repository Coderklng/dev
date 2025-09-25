import express from "express";
import color from "colors";
import { MongoClient } from "mongodb";
import { name } from "ejs";
import session  from "express-session";
import multer from "multer";
const app = express();
app.use(session({
   secret:"key",
   resave:true,
   saveUninitialized:false,
   cookie:{secure:true},
}))
app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const url = "mongodb://localhost:27017";
const database = "college";
const table = "student";
const Client = new MongoClient(url);

app.get("/",(req,res)=>{
   res.setHeader("Set-Cookie",'name=kartik');
   res.setHeader('Set-Cookie','login=true');
   res.render("form.ejs");
});

app.get("/under",(req,res)=>{
  let CookieData = req.get('cookie');
  CookieData = CookieData.split("=");
  if(CookieData[0] == CookieData[1]){
     res.send("Here Your Data Seen");
  }
  res.send("Please login your account");
  console.log(CookieData[0]);
});
const storage = multer.diskStorage({
   destination:function (req,file,cb){
    cb(null,"upload");
   },
   filename:function (req,file,cb){
    cb(null,file.originalname);
   }
});

app.get("/profile",(req,res)=>{
    req.session.data = req.query;
    let data = req.session.data;
    res.render("form",{data});
    console.log(data);
});

const mul = multer({storage:storage});
app.post("/form", mul.single('file'), async(req,res)=>{
     res.send({
        message:"File Upload Succesfully",
        info:req.file,
     })
});

app.listen(3200,()=>{
 console.log(color.bgRed("Server listen port no 3200"));
});