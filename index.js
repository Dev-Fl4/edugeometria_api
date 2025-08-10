import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json())

app.get('/', (req, res) =>{
    res.send('EDUGeometria api')
})

import authRoutes from './routes/auth.routes.js';
app.use('/auth', authRoutes)

import topicRoutes from './routes/topic.routes.js';
app.use('/topic',  topicRoutes)

app.listen(PORT, () =>{
    console.log(`Server running in port: ${PORT}`)
})