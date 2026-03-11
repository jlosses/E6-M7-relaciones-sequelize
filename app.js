const sequelize = require('./src/config/database');
const { Usuario, Publicacion } = require('./src/models');

async function main() {
    try {
        await sequelize.sync({ force: true });
        console.log('Base de datos sincronizada');

        // Crear un usuario
        const nuevoUsuario = await Usuario.create({
            nombre: 'Carlos',
            email: 'carlos@example.com'
        });
        await nuevoUsuario.createPublicacion({
            titulo: 'Mi primera publicación',
            contenido: 'Este es el contenido de mi post, creado con Sequelize.'
        });
        const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, { 
            include: [Publicacion] 
        });
        console.log(JSON.stringify(usuarioConPublicaciones, null, 2));
    } catch (error) {
        console.error('Error al sincronizar la base de datos:', error);
    } finally {
        await sequelize.close();
    }

}

main();