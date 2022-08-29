
const Products = require('../Model/products.js');
const products_DB = async (req, res) => {

    const { name, desc, category, price } = req.body;

    if (name, desc, category, price !== "") {

        try {
            const products = Products.build({

                name: name,
                description: desc,
                category: category,
                price: price
            })
            await products.save();

        } catch (error) {
            console.log('Error' + error);
        }
        // return res.json({ 'Msg': 'Cadastrado com sucesso' })
        // res.status(201).json({ 'Msg': 'Cadastrado com sucesso' })
        res.render('pages/home');

    } else {

        res.json({ 'Erro': 'Por favor prencha os campos' });

    }

}
module.exports = products_DB;
