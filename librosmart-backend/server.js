require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/database");

const libroRoutes = require("./routes/libroRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");
const pedidoRoutes = require("./routes/pedidoRoutes")
const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/api/libros", libroRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/pedidos", pedidoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en puerto ${PORT}`);

});