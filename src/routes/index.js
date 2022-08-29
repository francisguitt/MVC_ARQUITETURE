const express = require('express');
const routes = express.Router();

const Auth = require('../Auth/index.js');

const homeCotroller = require('../controllers/homeController.js');
const products_DB = require('../controllers/RegisterProductsController.js');
const customers_DB = require('../controllers/customersController.js');
const listAllController = require('../controllers/listAllController.js');
const UpdateController = require('../controllers/updateController.js');
const deleteProducts = require('../controllers/deleteProducts.js');

routes.get('/home', homeCotroller);
routes.get('/listar', listAllController);
routes.get('/customers', Auth.private, customers_DB);
routes.post('/cadastrar', Auth.private, products_DB);
routes.put('/atualizar/:id', UpdateController);
routes.delete('/remove/:id', deleteProducts);



module.exports = routes;