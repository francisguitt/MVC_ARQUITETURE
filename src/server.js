const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const mustache = require('mustache-express');
dotenv.config();
const app = express();
const mainRoutes = require('./routes/index.js');
app.use(express.static(path.join(__dirname, '../public')))
app.set('view engine', 'mustache');
app.set('views', path.join(__dirname, 'views'));
app.engine('mustache', mustache());


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(mainRoutes);

app.listen(5000, () => {
    console.log('Running on 5000');
})