import mongoose from "mongoose"
import { noteModel } from "../db/notes.schema.js";
export async function getAllNotes(req,res){
    try {
        const data= await noteModel.find().sort({createdAt:-1});
        return res.status(201).json(data);

    } catch (error) {
        res.status(401).json({message:"Internal server error"});
        
    }
}
export async function postANote(req,res){
      try {
        const{title,content}=req.body;
        const newNote=new noteModel({title,content});
       const savedNote= await newNote.save()
        return res.status(201).json(savedNote);
      } catch (error) {
        return res.status(401).json("Internal server error ")
      }
}
export async function deleteNode(req,res){
      try {
        const id=req.params.id;
        const deletedNote=await noteModel.findByIdAndDelete(id);
        if(!deletedNote)return res.status(401).json({message:"Invalid Id"})
          return res.status(201).json({message:"Note deleted Sucessfully"})
      } catch (error) {
        return res.status(401).json({message:"Error deleting note"})
      }
}
export async function updateNote(req,res){
      try {
        const id=req.params.id;
        const {title,content}=req.body
        const updatedNode=await noteModel.findByIdAndUpdate(id,{title,content},{new:true})
        if(!updatedNode)return res.status(401).json({message:"Note not found"} )
        return res.status(201).json(updatedNode)
      } catch (error) {
        res.status(401).json({message:"Error updating note"})
      }
    } 
    
    export async function getNoteById(req,res){
      try {
        const id=req.params.id
        const note=await noteModel.findById(id)
        if(!note){
          return res.status(401).json({message:"Note not found "})
        }
        return res.status(201).json({message:"Note fetched successfully!"})
        
      } catch (error) {
        console.error(error);
        return res.status(401).json({message:"Error finding note"})
      }
    }
