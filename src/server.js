const express = require('express');
const app = express();
const path = require('path');
const dotenv = require('dotenv');
const cors = require('cors');
const mustache = require('mustache-express');
dotenv.config();
app.use(cors());


const mainRoutes = require('./routes/index.js')
app.use(express.static(path.join(__dirname, '../public')))
app.set('view engine', 'mustache');
app.set('views', path.join(__dirname, 'views'));
app.engine('mustache', mustache());


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(mainRoutes);

app.use((req, res) => {
    res.status(404).json({ 'Error': 'Páge not found' })
})

app.listen(process.env.PORT, () => {
    console.log(`Running on ${process.env.PORT}`);
})