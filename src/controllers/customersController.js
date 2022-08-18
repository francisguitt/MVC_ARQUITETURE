

const Customers = require('../Model/customers.js');
const customers_DB = async (req, res) => {
    const allCustomers = await Customers.findAll();
    res.json(allCustomers);
}


module.exports = customers_DB;