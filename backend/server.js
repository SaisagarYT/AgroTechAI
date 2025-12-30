const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

const PORT = process.env.PORT;
app.listen(()=>{
    console.log(`https://localhost:${PORT}`);
})