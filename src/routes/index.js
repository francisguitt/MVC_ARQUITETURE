const express = require('express');
const routes = express.Router();

const Auth = require('../Auth/index');

const homeCotroller = require('../controllers/homeController.js');
const products_DB = require('../controllers/productsController.js');
const customers_DB = require('../controllers/customersController.js');

routes.get('/',homeCotroller);
routes.get('/products',Auth.private ,products_DB);
routes.get('/customers', customers_DB);

module.exports = routes;