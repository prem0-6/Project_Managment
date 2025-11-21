import mongoose from "mongoose";
const UserSchema  = new mongoose.Schema({
    username :{type:String,required:true,unique:true,lowercase:true,trim:true,index:true},
    email :{type:String,required:true,unique:true,lowercase:true,index:true},
    password:{type:String,required:true},
    role:{type:String,enum:["user","admin"],default:"user"},
    refreshtoken:{type:String},

},
{
    timestamps:true,
});
const User = mongoose.model("User",UserSchema);
export default User;
