import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/db.js';
import authRouters from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true,
}));

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.use('/api/auth', authRouters);
app.use('/api/students', studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT , ()=> {
    console.log(`Server is running on http://localgost:${PORT}`);
    
});