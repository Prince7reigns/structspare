import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:6,
        select: false
    },
    refreshTokenHash: { 
            type: String, 
            select: false 
    },
},{ timestamps: true })

userSchema.pre('save', async function(){
    if(!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password,12);
})

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password,this.password)
}

userSchema.set('toJSON',{
    transform: (_d, ret) => { ret.id = ret._id;  delete ret.password; delete ret.refreshTokenHash; delete ret._id; delete ret.__v; return ret; },
})

export const User = mongoose.model('user',userSchema)



