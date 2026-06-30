const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password_hash: {
        type: String,
        required: true
    },

    rol: {
        type: String,
        enum: ["cliente", "administrador"],
        default: "cliente"
    },

    fecha_registro: {
        type: Date,
        default: Date.now
    },

    activo: {
        type: Boolean,
        default: true
    },

    direcciones: [
        {
            tipo: {
                type: String,
                required: true
            },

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
        }
    ],

    preferencias: {

        generos_favoritos: [
            {
                type: String
            }
        ],

        notificaciones_email: {
            type: Boolean,
            default: true
        }

    }

});

module.exports = mongoose.model("Usuario", usuarioSchema);