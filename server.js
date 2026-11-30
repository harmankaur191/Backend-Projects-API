import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';



const app = express();
const PORT = process.env.PORT || 3001;
 

app.use(express.json());


 

  app.listen(PORT, () =>{ 
    console.log(`🌍 Now listening on localhost:${PORT}`)});
