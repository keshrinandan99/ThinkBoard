import express from 'express'
import { getAllNotes,deleteNode,updateNote,postANote, getNoteById } from '../controllers/notes.controller.js';

const router=express.Router();

router.get("/",getAllNotes)
router.get("/:id",getNoteById)
router.post('/',postANote)
router.put("/:id",updateNote)
router.delete('/:id',deleteNode)
export default router;

