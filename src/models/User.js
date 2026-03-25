import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name:{
        type:String, 
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    is_admin:{
        type:Number,
        default:0
    },
    is_blocked:{
        type:Boolean,
        default:false
    },
});

const User = mongoose.model('User',userSchema);

export default User;