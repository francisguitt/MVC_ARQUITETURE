const Products = require('../Model/products.js');
const { Op } = require('sequelize');

const Update = async (req, res) => {
    const { id } = req.params;

    const { name, desc, category, price } = req.body;

    const updateProducts = await Products.findOne({ where: { id: id } });
    if (!updateProducts) {
        res.json({ msg: 'Produto não encontrdao !' })

    } else {
        await updateProducts.update({ name, desc, category, price }, { where: { id: id } });
        res.json({ msg: 'Produto atualizado com sucesso' });
    }

    // res.render('pages/home')

}

module.exports = Update;