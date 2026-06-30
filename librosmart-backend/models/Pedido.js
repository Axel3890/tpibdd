const mongoose = require("mongoose");

const pedidoSchema = new mongoose.Schema({

    numero_pedido: {
        type: String,
        required: true,
        unique: true
    },

    usuario_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },

    estado: {
        type: String,
        enum: [
            "pendiente",
            "procesando",
            "enviado",
            "entregado",
            "cancelado"
        ],
        default: "pendiente"
    },

    activo: {
        type: Boolean,
        default: true
    },

    fecha_creacion: {
        type: Date,
        default: Date.now
    },

    fecha_entrega: {
        type: Date
    },

    items: [
        {
            libro_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Libro",
                required: true
            },

            titulo_snapshot: {
                type: String,
                required: true
            },

            precio_unitario: {
                type: Number,
                required: true
            },

            cantidad: {
                type: Number,
                required: true
            },

            subtotal: {
                type: Number,
                required: true
            }
        }
    ],

    direccion_envio: {

        calle: {
            type: String,
            required: true
        },

        ciudad: {
            type: String,
            required: true
        },

        provincia: {
            type: String,
            required: true
        },

        cp: {
            type: String,
            required: true
        }

    },

    total: {
        type: Number,
        required: true
    },

    pago: {

        metodo: {
            type: String,
            required: true
        },

        estado: {
            type: String,
            required: true
        },

        transaccion_id: {
            type: String
        }

    }

});

module.exports = mongoose.model("Pedido", pedidoSchema);