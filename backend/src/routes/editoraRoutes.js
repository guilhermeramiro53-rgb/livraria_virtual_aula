import express from "express";
import editoraController from "../controllers/editorasController.js";

const routeEditora = express.Router();

routeEditora.get("/", editoraController.getAllEditora);
routeEditora.get("/:email", editoraController.editoraByEmail);
routeEditora.post("/", editoraController.storeEditora);
routeEditora.put("/:id", editoraController.updateEditoraById);
routeEditora.delete("/:id", editoraController.removeEditora);

export default routeEditora;
