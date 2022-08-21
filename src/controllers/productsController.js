
const Products = require('../Model/products.js');
const products_DB = async (req, res) => {
    const allProducts = await Products.findAll();
    // res.json(allProducts)

    res.render('pages/products',{
        allProducts:allProducts
    })
}


module.exports = products_DB;