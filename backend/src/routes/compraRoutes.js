import express from "express";
import compraController from "../controllers/comprasController.js"

const routeCompra = express.Router();

routeCompra.get("/", compraController.getallCompras);
routeCompra.get("/:id", compraController.compraByid);
routeCompra.post("/", compraController.storeCompra);
routeCompra.put("/:id", compraController.updateCompraByid);
routeCompra.delete("/:id", compraController.removeCompra);

export default routeCompra;
