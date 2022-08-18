const express = require('express');
const routes = express.Router();


const homeController = require('../controllers/homeController.js');
const products_DB = require('../controllers/productsController');
const customers_DB = require('../controllers/customersController');
routes.get('/', homeController);
routes.get('/products', products_DB);
routes.get('/customers', customers_DB);
module.exports = routes;