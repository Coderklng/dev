import {MongoClient} from "mongodb";
import express from "express";
const app = express();
import colors from "colors";
const dbName = "college";
const url = "mongodb://localhost:27017";

async function dbConnection(params) {
  try{
    const Client = new MongoClient(url);
    await Client.connect();
    const db = await Client.db(dbName);
    const collection = await db.collection("student");
    const insertQuery = await collection.insertOne({name:"Ronak",age:20,stream:"BCA"});
    return insertQuery;
  }catch(error){
   console.log(colors.bgCyan("Dtabase not connected Succesfullly" + error));
  }
}

dbConnection();

app.listen(5600,()=>{
  console.log(colors.bgGreen("Server Listen port no 5600 restart"));
});