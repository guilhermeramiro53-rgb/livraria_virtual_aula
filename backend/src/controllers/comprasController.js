import comprasModel from "../models/comprasModel.js";

class CompraController {
    async getallCompras(req, res) {
        const allCompras = await comprasModel.showCompras();

        if (allClientes.length === 0 ) {
            return res.json ({
                message: "Nenhuma compra encontrada!",
            });
        }
        return res.json(allCompras);
    }

    async compraByid(req, res) {
        const { id } = req.params;

        const [findCompras] = await comprasModel.getComprasByCodigo(id);

        if (findCompra) {
            return res.status(404).json({
                message: "Compras não encontrada!"
            });
        }
        return res.status(200).json(findCompras)
    }

    async storeCompra(req, res) {
        const {id_compra, qtde, valor, desconto, data_compra, id_livro, id_cliente} = req.body

        if (id_compra || qtde || valor || desconto || data_compra || id_livro || id_cliente) {
            return res.status(400).json({
                message: "Todos os campos obrigatóios!"
            });
        }

        const [findCompra] = await comprasModel.getComprasByid(id);
        
        if (findCompra) {
            return res.status(409).json({
                message: "Compra com esse código já cadastrada!"
            });
        }

        const createCompra = await comprasModel.createCompra(req.body);

        if (createCompra.affectedrows === 0) {
            return res.status(400).json({
                message: "Não foi possível realizar o cadastro!"
            });
        }

        return res.status(201).json({
            message: "Compra cadastrada com sucesso!"
        });
    }

    async updateCompraByid(req, res) {
        const id = Number(req.params.id);
        const {id_compra, qtde, valor, desconto, data_compra, id_livro, id_cliente} = req.body;

        if (id_compra || qtde || valor || desconto || data_compra || id_livro || id_cliente) {
            return res.status(400).json({
                message: "Todos os campos são obrigatórios!"
            });
        }

        const [findCompra] = await comprasModel.getComprasByid(id);

        if (findCompra && findCompra.id ===id) {
            return res.status(409).json({
                message: "Já existe outra compra com esse código!"
            });
        }

        const updateCompra = await comprasModel.updateCompra(id, req.body);

        if (updateCompra.affectedRows === 0) {
            return res.status(404).json({
                message: "Compra não encontrada para atualizar!"
            });
        }

        return res.status(200).json({
            message: "Compra atualizada com sucesso!"
        });
    }

    async removeCompra(req, res) {
        const id = Number(req.params.id);

        const [findCompra] = await comprasModel.getCompraById(id);

        if (!findCompra) {
            return res.status(404).json({
                message: "Compra não encontrada!"
            });
        }

        const deleteCompra = await comprasModel.deleteCompra(id);

        if (deleteCompra.affectedRows === 0) {
            return res.status(400).json({
                message: "Não foi possível deletar a compra!"
            });
        }

        return res.status(200).json({
            message: "Compra deletada com sucesso!"
        });
    }
}

export default new CompraController();