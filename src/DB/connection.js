import mongoose from "mongoose";
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MONGODB CONNECTION SUCCESFULL");
    }catch(error){
        console.log("MONGODB CONNECTION FAILED",error);
    }
}
export default connectDB;