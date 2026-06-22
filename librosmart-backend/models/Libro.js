const mongoose = require("mongoose");

const libroSchema = new mongoose.Schema({

    isbn: {
        type: String,
        required: true
    },

    titulo: {
        type: String,
        required: true
    },

    autor: {

        nombre: String,

        nacionalidad: String,

        bio_corta: String

    },

    editorial: String,

    precio: Number,

    stock: Number,

    categorias: [String],

    calificacion_promedio: {

        type: Number,

        default: 0

    },

    activo: {

        type: Boolean,

        default: true

    },

    fecha_alta: {

        type: Date,

        default: Date.now

    },

    resenas: [

        {

            usuario_id: mongoose.Schema.Types.ObjectId,

            calificacion: Number,

            comentario: String,

            fecha: Date

        }

    ]

});

module.exports = mongoose.model("Libro", libroSchema);