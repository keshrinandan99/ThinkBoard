import dotenv from 'dotenv'
dotenv.config();
import express from "express";
import noteRoutes from './routes/notes.routes.js'
import  rateLimit  from './middleware/rateLimit.js';
import cors from "cors"
import {connectDb} from './config/config.js'
import path from 'path'
const app=express();
console.log("url ",process.env.MONGODB_URI);
connectDb();
app.use(rateLimit)
if(process.env.NODE_ENV!=="production"){
app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );
}  

const __dirname=path.resolve()

app.use(express.json());

app.use('/api/notes', noteRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}



app.listen(5001, () => {
    console.log('Server listening on port : 5001');
});
