const { sequelize } = require('../config/database');
const { DataTypes } = require('sequelize');

const Publicacion = sequelize.define('Publicacion', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    contenido: {
        type: DataTypes.TEXT,
        allowNull: false,
    }
});

module.exports = Publicacion;