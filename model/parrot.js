import mongoose from "mongoose";
import colors from "colors";
mongoose.connect("mongodb://127.0.0.1:27017/foolish",{
}).then(()=>{
  console.log(colors.rainbow("Database Connected Succesfully"));
}).catch((error)=>{
  console.log("Database Connected Error" + error);
});

const RainbowSchema = new mongoose.Schema({
    userName:{
      type:String,
      required:true,
    },email:{
      type:String,
      required:true,
    },password:{
      type:String,
      required:true,
    },address:{
      type:String,
      required:true,
    }
});

const StudentModel = mongoose.model('StudentModel',RainbowSchema);
export default StudentModel;
