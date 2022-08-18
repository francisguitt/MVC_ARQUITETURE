
const Products = require('../Model/products.js');
const products_DB = async (req, res) => {
    const allProducts = await Products.findAll();
    res.json(allProducts)
}


module.exports = products_DB;