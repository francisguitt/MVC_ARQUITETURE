const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const mainRoutes = require('./routes/index.js');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(mainRoutes);

app.listen(5000, () => {
    console.log('Running on 8000');
})