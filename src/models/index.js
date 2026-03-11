const Usuario = require('./Usuario');
const Publicacion = require('./Publicacion');

Usuario.hasMany(Publicacion, { foreignKey: "usuarioId" });
Publicacion.belongsTo(Usuario, { foreignKey: "usuarioId" });

module.exports = {
    Usuario,
    Publicacion 
};