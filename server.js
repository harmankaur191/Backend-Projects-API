import 'dotenv/config';
import express from 'express';
import connection from './config/connection.js';
import userRoutes from './routes/api/userRoutes.js';
import projectRoutes from './routes/api/projectRoutes.js';
import taskRoutes from './routes/api/taskRoutes.js';


connection
.then(()=> console.log('Connected to database successfully!'))
.catch((e)=> console.log(e));


const app = express();
const PORT = process.env.PORT || 3001;
 

app.use(express.json());
app.use('/api',userRoutes);
app.use('/api', projectRoutes);
app.use('/api',taskRoutes);

 

  app.listen(PORT, () =>{ 
    console.log(`🌍 Now listening on localhost:${PORT}`)});
