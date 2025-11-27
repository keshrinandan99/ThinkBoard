import dotenv from 'dotenv'
dotenv.config();
import express from "express";
import noteRoutes from './routes/notes.routes.js'
import  rateLimit  from './middleware/rateLimit.js';
import cors from "cors"
import {connectDb} from './config/config.js'
const app=express();
console.log("url ",process.env.MONGODB_URI);
connectDb();
app.use(rateLimit)
  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );

app.use(express.json());

app.use('/api/notes', noteRoutes);

app.listen(5001, () => {
    console.log('Server listening on port : 5001');
});
