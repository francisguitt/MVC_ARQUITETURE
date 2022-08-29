const { Model, DataTypes } = require('sequelize');
const sequelize = require('../instances/pg.js');

const Products = sequelize.define('Products', {
    id: {
    primaryKey:true,
        autoIncrement:true,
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
}, {
    tableName: "products",
    timestamps: false
})

module.exports = Products;