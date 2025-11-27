import mongoose, { Types } from 'mongoose'

const notes=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    }
},{timestamps:true})

export const noteModel=mongoose.model("Notes",notes);