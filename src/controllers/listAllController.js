const Products = require('../Model/products.js');
const listAllController = async (req, res) => {
    const listAllProducts = await  Products.findAll({})
     res.render('pages/list',{
        listAllProducts
     })
    
} 

module.exports = listAllController;