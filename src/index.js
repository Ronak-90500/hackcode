const express =require('express');
const app = express();
require('dotenv').config();
const main = require('./config/db');
const cookieParser = require('cookie-parser');
const User = require('./models/user');

app.use(express.json());
app.use(cookieParser());

main()
.then(async() => {
app.listen(process.env.PORT,() => {
    console.log(`Server is running on port: ${process.env.PORT}`)
})
})
.catch((err) => {
    console.log("DB connection error:", err);
})
