import mongoose from "mongoose";
const ProjectSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:["active","inactive"],
        default:"active"
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    
},{
    timestamps:true,
})
const Project = mongoose.model("Project",ProjectSchema);
export default Project;