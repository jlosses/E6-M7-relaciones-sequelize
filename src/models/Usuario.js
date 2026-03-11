const {sequelize} = require('../config/database');
const {DataTypes} = require('sequelize');

const Usuario = sequelize.define('Usuario', {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
    }
});

module.exports = Usuario;