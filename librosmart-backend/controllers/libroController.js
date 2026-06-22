const Libro = require("../models/Libro");

// =======================
// Crear un libro
// =======================
const crearLibro = async (req, res) => {
    try {

        const libro = new Libro(req.body);

        await libro.save();

        res.status(201).json({
            mensaje: "Libro creado correctamente",
            libro
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al crear el libro",
            error: error.message
        });

    }
};

// =======================
// Obtener todos los libros activos
// =======================
const obtenerLibros = async (req, res) => {

    try {

        const libros = await Libro.find({ activo: true });

        res.json(libros);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener libros",
            error: error.message
        });

    }

};

// =======================
// Obtener libro por ID
// =======================
const obtenerLibroPorId = async (req, res) => {

    try {

        const libro = await Libro.findOne({
            _id: req.params.id,
            activo: true
        });

        if (!libro) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json(libro);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener el libro",
            error: error.message
        });

    }

};

// =======================
// Actualizar libro
// =======================
const actualizarLibro = async (req, res) => {

    try {

        const libro = await Libro.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!libro) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro actualizado correctamente",
            libro
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar",
            error: error.message
        });

    }

};

// =======================
// Baja lógica
// =======================
const eliminarLibro = async (req, res) => {

    try {

        const libro = await Libro.findByIdAndUpdate(
            req.params.id,
            {
                activo: false
            },
            {
                new: true
            }
        );

        if (!libro) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro eliminado correctamente (baja lógica)",
            libro
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al eliminar",
            error: error.message
        });

    }

};

module.exports = {
    crearLibro,
    obtenerLibros,
    obtenerLibroPorId,
    actualizarLibro,
    eliminarLibro
};