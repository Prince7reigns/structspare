import mongoose from "mongoose";

const questionSchema =new mongoose.Schema({
  title:{
    type:String,
    required:true,
    trim:true
  },
  problemLink:{
    type:String,
    trim:true
  },
  pattern:{
    type:String,
    required:true,
    trim:true,
    lowercase: true,
  },
  effortLevel:{
    type:Number,
    required:true,
    enum:[1,2,3],
    default:1
  },
  approachNote:{
    type:String,
    trim:true,
    maxLength:500
  },
  lastRevisedAt:{
    type:Date,
    required:true,
    default:Date.now
  },
  revisionCount:{
    type:Number,
    default:0,
  },

  owner:{
    type:mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required:true,
    index:true
  }
},{ timestamps: true })



questionSchema.set('toJSON', {
  transform: (_d, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; return ret; },
});

export const Question = mongoose.model('question', questionSchema);
