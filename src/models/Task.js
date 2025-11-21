import mongoose from "mongoose";
const TaskSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    status:{
        type:String,
        enum:["in-progress","completed","todo"],
        default:"todo",
        required:true,
    },
    project:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Project",
        required:true,
    },
    priority:{
        type:String,
        enum:["low","medium","high"],
        default:"low",
        required:true,
    },
    dueDate:{
        type:Date,
        required:true,
    }
},{
    timestamps:true,
});
const Task = mongoose.model("Task",TaskSchema);
export default Task;