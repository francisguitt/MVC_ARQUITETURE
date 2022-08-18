const { Model, DataTypes } = require('sequelize');
const sequelize = require('../instances/pg.js');

const Products = sequelize.define('Products', {
    id: {
        primaryKey: true,
        type: DataTypes.INTEGER
    },
    name: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.STRING
    },
    category: {
        type: DataTypes.STRING
    },
    price: {
        type: DataTypes.NUMBER
    },
    in_stock: {
        type: DataTypes.BOOLEAN
    }
}, {
    tableName: "products",
    // tableName: "customers",
    timestamps: false
})

module.exports = Products;