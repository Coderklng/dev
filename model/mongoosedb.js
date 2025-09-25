import mongoose from "mongoose";
const url = "mongodb://localhost:27017/redimi";
mongoose.connect(url, {

}).then(() => {
    console.log('Database connected Succesfully');
}).catch((error) => {
    console.log("Database not Connected" + error);
});

// created Scheme in Mongoose 
const DatabaseScheme = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    }, age: {
        type: Number,
        required: true,
    }, pin: {
        type: Number,
        required: true,
    }
});

// create model in mongoose
const model =  mongoose.model("model", DatabaseScheme);
export {model};