import mongoose from "mongoose";

const connectToDb= ()=>{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("database is connected")
    })

}

export default connectToDb;

