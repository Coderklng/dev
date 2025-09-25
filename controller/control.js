import handleJsonData from "../model/userDb.js";
import { model } from "../model/mongoosedb.js";
const usersInfo = (req, res) => {
  let rain = ['Anil', 'Ram', 'Rahul', 'Sumit', 'Gurudwara'];
  var data = "<ul>";
  for (var i = 0; i < rain.length; i++) {
    data += `<li><a href='/user/${rain[i]}'>${rain[i].toUpperCase()}</a></li>`;
  }
  data += "</ul>";
  res.send(data);
}
const ipChecker = (req, res, next) => {
  // Correct way to get IP
  let ip = req.ip || req.connection.remoteAddress || req.socket.remoteAddress;

  // if you're behind a proxy (like nginx), trust proxy first
  // app.set('trust proxy', true); in your main file

  // For debugging
  console.log("Client IP:", ip);

  if (ip === "192.168.1.59") {
    // Block the IP
    res.status(403).send("IP Address Blocked. Please behave properly, your IP is not allowed.");
  } else {
    next();
  }
};

const GetData = async (req, res) => {

  let rain = await handleJsonData();
  res.json(rain);
}

const handleUser = (req, res) => {
  let userData = req.params.name;
  console.log(userData);
}


const fullData = async (req, res) => {
  let data = await handleJsonData();
  res.json(data);
}

const DeleteJsonData = async (req, res) => {
  let id = req.params.id;
  let io = await handleJsonData();
  let data = io.filter(user => user.id != id);
  if (data.length == 0) {
    res.status(505).send("Internal Server Error");
  }
  res.send(data);
}
const Fusion = async (req, res) => {
  try {
    // Create a new instance of your model
    const data = new model({
      name: "kartik",
      age: 20,
      pin: 123,
    });
    // Save it to the database
    const deep = await data.save();
    console.log(deep);
    res.status(201).json(deep); // send response back to client
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
};

const updateDataApi = async (req, res) => {
  try {
    const response = await model.updateOne({ name: "kartik" }, { $set: { age: 26 } });
    res.status(201).json(response);
    console.log(response);
  } catch (error) {
    console.log("No Updated Data in Mongodb");
  }
}

const deleteDataApi = async(req,res)=>{
  try{
  const id = req.params.id;
  const deleteApi = await  model.findByIdAndDelete(id);
  res.status(201).json({message:"Deleted Succesfully", deleteApi});
  console.log(deleteApi); 
}catch(error){
    console.log("Error no delete data in database" + error);
  }
}

const AllGettingData = async(req,res)=>{
   try{
    const id = req.params.id;
    const data = await model.findById(id);
    if(data != null){
     res.status(201).json({message:"Getting Data Succesfully",data});
     console.log(data);
    }
    res.status(501).json({message:"Errror Getting Data",data});
   }catch(error){
    console.log("Error No Getting Data" + error);
   }
}

const AcessData = async(req,res)=>{
  try{
  const data = await model.find();
  if(data != null){
    res.status(201).json({message:"Getting data acess",data});
    console.log(data);
  }
  res.status(501).json({message:"Internal Server Error",data});
  }catch(error){
    console.log(error);
  }
}

export { usersInfo, handleUser, ipChecker, GetData, DeleteJsonData, fullData, Fusion ,updateDataApi,deleteDataApi,AllGettingData,AcessData};