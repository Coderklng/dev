import mongoose from "mongoose";
import colors from "colors";
mongoose.connect("mongodb://127.0.0.1:27017/college",{
}).then(()=>{
    console.log(colors.bgMagenta("Database Connected Succesfully"));
}).catch((error)=>{
    console.log(colors.bgCyan("Database Connected Error" + error));
});

const MongooseSchema = new mongoose.Schema({
   email:{
    type:String,
    required:true,
  },password:{
    type:String,
    required:true,
  },date:{
    type:String,
  }
});

const MongooseModel = new mongoose.model('MongooseModel',MongooseSchema);
export default MongooseModel;