const Products = require('../Model/products.js');
const deleteProducts = async (req, res) => {
    const { id } = req.params;
    try {
        const removeProducts = await Products.findOne({ where: { id: id } });
        if (!removeProducts) {
            res.json({ msg: 'Produto não encontrado' });
        } else {
            await removeProducts.destroy({ where: { id: id } });
            res.json({ msg: 'Produto deletado com sucesso!' });
        }
    } catch (error) {
        console.log(error);
    }

}


module.exports = deleteProducts;