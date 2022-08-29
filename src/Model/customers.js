const { Model, DataTypes } = require('sequelize');
const sequelize = require('../instances/pg.js');

const Customers = sequelize.define('Customers', {
    id: {
        primaryKey: true,
        autoIncrement: true,
        type: DataTypes.INTEGER
    },
    name: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING
    },
    cpf: {
        type: DataTypes.STRING
    },
    address: {
        type: DataTypes.STRING
    },
    city: {
        type: DataTypes.STRING
    },
    state: {
        type: DataTypes.STRING
    },
    birthday: {
        type: DataTypes.DATE
    }
}, {

    tableName: "customers",
    timestamps: false
})

module.exports = Customers;