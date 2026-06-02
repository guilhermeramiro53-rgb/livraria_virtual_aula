import express from "express";
import livrosController from "../controllers/livrosController.js"

const routeLivros = express.Router();

routeLivros.get("/", livrosController.getAllLivros);
routeLivros.get("/:email", livrosController.livroByEmail);
routeLivros.post("/", livrosController.storeLivros);
routeLivros.put("/:id", livrosController.updateLivroById);
routeLivros.delete("/:id", livrosController.removeLivro);

export default routeLivros;
