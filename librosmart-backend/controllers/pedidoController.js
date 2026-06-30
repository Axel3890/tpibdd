const Pedido = require("../models/Pedido");

const crearPedido = async (req, res) => {

    try {

        const pedido = new Pedido(req.body);

        await pedido.save();

        res.status(201).json({
            mensaje: "Pedido creado correctamente",
            pedido
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al crear el pedido",
            error: error.message
        });

    }

};


const obtenerPedidos = async (req, res) => {

    try {

        const pedidos = await Pedido.find({ activo: true });

        res.json(pedidos);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener los pedidos",
            error: error.message
        });

    }

};

const obtenerPedidoPorId = async (req, res) => {

    try {

        const pedido = await Pedido.findOne({
            _id: req.params.id,
            activo: true
        });

        if (!pedido) {

            return res.status(404).json({
                mensaje: "Pedido no encontrado"
            });

        }

        res.json(pedido);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener el pedido",
            error: error.message
        });

    }

};

const actualizarPedido = async (req, res) => {

    try {

        const pedido = await Pedido.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!pedido) {

            return res.status(404).json({
                mensaje: "Pedido no encontrado"
            });

        }

        res.json({
            mensaje: "Pedido actualizado correctamente",
            pedido
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar el pedido",
            error: error.message
        });

    }

};

const eliminarPedido = async (req, res) => {

    try {

        const pedido = await Pedido.findByIdAndUpdate(
            req.params.id,
            {
                activo: false
            },
            {
                new: true
            }
        );

        if (!pedido) {

            return res.status(404).json({
                mensaje: "Pedido no encontrado"
            });

        }

        res.json({
            mensaje: "Pedido eliminado correctamente (baja lógica)",
            pedido
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al eliminar el pedido",
            error: error.message
        });

    }

};

module.exports = {
    crearPedido,
    obtenerPedidos,
    obtenerPedidoPorId,
    actualizarPedido,
    eliminarPedido
};