// Thre is no need to create backend folder 
// I just show you the basic server.js file for backend and connection to database
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
dotenv.config();
const app = express();
app.use(express.json());

// Connect to DB
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port http://localhost:${PORT}`));

