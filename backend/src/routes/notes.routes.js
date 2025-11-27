import express from 'express'
import { getAllNotes,deleteNode,updateNote,postANote } from '../controllers/notes.controller.js';

const router=express.Router();

router.get("/",getAllNotes)
router.post('/',postANote)
router.put("/:id",updateNote)
router.delete('/:id',deleteNode)
export default router;

