const express = require ("express");
const connectDB = require('./config/db');
require('dotenv').config();


const app = express();
connectDB();

app.listen(process.env.PORT, () => console.log("Server started on " + process.env.PORT))