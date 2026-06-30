const Usuario = require("../models/Usuario");


const crearUsuario = async (req, res) => {

    try {

        const usuario = new Usuario(req.body);

        await usuario.save();

        res.status(201).json({
            mensaje: "Usuario creado correctamente",
            usuario
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al crear el usuario",
            error: error.message
        });

    }

};

const obtenerUsuarios = async (req, res) => {

    try {

        const usuarios = await Usuario.find({ activo: true });

        res.json(usuarios);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener los usuarios",
            error: error.message
        });

    }

};

const obtenerUsuarioPorId = async (req, res) => {

    try {

        const usuario = await Usuario.findOne({
            _id: req.params.id,
            activo: true
        });

        if (!usuario) {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

        res.json(usuario);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener el usuario",
            error: error.message
        });

    }

};

const actualizarUsuario = async (req, res) => {

    try {

        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!usuario) {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

        res.json({
            mensaje: "Usuario actualizado correctamente",
            usuario
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar el usuario",
            error: error.message
        });

    }

};

const eliminarUsuario = async (req, res) => {

    try {

        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            {
                activo: false
            },
            {
                new: true
            }
        );

        if (!usuario) {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

        res.json({
            mensaje: "Usuario eliminado correctamente (baja lógica)",
            usuario
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al eliminar el usuario",
            error: error.message
        });

    }

};

module.exports = {
    crearUsuario,
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario
};