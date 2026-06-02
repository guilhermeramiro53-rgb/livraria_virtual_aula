import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routeClientes from "./src/routes/clientesRoutes.js";
import routeCategoria from "./src/routes/categoriaRoutes.js";
import routeEditora from "./src/routes/editoraRoutes.js";
import routeCompra from "./src/routes/compraRoutes.js";
import routeLivros from "./src/routes/livrosRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5600;

app.use("/clientes", routeClientes)
app.use("/categoria", routeCategoria)
app.use("/editora", routeEditora)
app.use("/compras", routeCompra)
app.use("/livros",routeLivros )


app.listen(PORT, () => {
    return console.log(`Servidor rodando http://localhost:${PORT}`)
});