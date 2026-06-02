import clientesModel from "../models/clientesModel.js";

class ClientesController {
    async getAllClientes(req, res) {
        const allCLientes = await clientesModel.showClientes();

        if (allCLientes.length === 0) {
            return res.json({
                message: "Nenhum usuário encontrado!",
            });
        }
        return res.json(allCLientes);
    }

    async clienteByEmail(req, res) {
        const { email } = req.params;

        const [findEmail] = await clientesModel.getClientebyEmail(email);

        if (findEmail?.email === email) {
            return res.json({
                message: "Email já cadastrado!"
            });
        }

        return res.json({ email });
    }

    async storeClientes(req, res) {
        const { nome, email, telefone, cidade, estado } = req.body;

        if (
            nome === "" ||
            !email ||
            !telefone ||
            !cidade ||
            !estado
        ) {
            return res.json({ message: "Todos os campos são Obrigatorias" })
        }

        const [findEmail] = await clientesModel.getClientebyEmail(email)

        if (findEmail?.email === email) {
            return res.json({
                message: "Email já cadastrado!"
            });
        }

        const createCliente = await clientesModel.createCliente(req.body);

        if (createCliente.affectedRows === 0) {
            return res.json({
                message: "Não foi possivel realizar o cadastro!"
            });
        }

        return res.json({
            message: "Cadastro realizado com Sucesso!",
        });
    }

    async updateClienteById(req, res) {
        const id = Number(req.params.id);

        const { nome, email, telefone, cidade, estado } = req.body;
        if (
            nome === "" ||
            !email ||
            !telefone ||
            !cidade ||
            !estado
        ) {
            return res.json({ message: "Todos os campos são Obrigatorias" })
        }

        const [findEmail] = await clientesModel.getClientebyEmail(email)

        if (findEmail?.email === email) {
            return res.json({
                message: "Email já cadastrado!",
            });
        }
        const updateCliente = await clientesModel.updateCliente(id, req.body);
        
        if (updateCliente.affectedRows === 0) {
            return res.json({
                message: "Não foi possivel realizar a atualização!"
            });
        }

        return res.json({
            message: "Cliente atualizado com sucesso"
        });
    }

    async removeCliente (req, res) {
        const id = Number(req.params.id);

        const deleteCliente = await clientesModel.deleteCliente(id);
    
        if (deleteCliente.affectedRows === 0) {
            return res.json({
                message: "Não foi possivel Deletar dados do Cliente!!"
            });
        }

        return res.json({
            message: "Cliente deletado com sucesso!"
        });
    }
}

export default new ClientesController();