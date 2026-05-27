require('dotenv').config();
const express = require ("express");
const connectDB = require('./config/db');
const User = require('./models/User');

const app = express();
app.use(express.json());
connectDB();


// Routes...


app.listen(process.env.PORT, () => console.log("Server started on " + process.env.PORT))