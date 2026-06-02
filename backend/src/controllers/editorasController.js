import editorasModel from "../models/editorasModel.js"

class EditorasController {
    async getAllEditora(req, res) {
        try {
            const editoras = await editorasModel.showEditora();

            if (!editoras || editoras.length === 0) {
                return res.json({
                    message: "nenhum editora encontrada!",
                });
            }

            return res.json(editoras);
        }catch (error) {
            return res.status(500).json({
                message: "Erro ao buscar editoras",
                error: error.message
            });
        }
    }

    async editoraByEmail(req, res) {
        const { email } = req.params;
    
        try {
            const [findEmail] = await editorasModel.getEditorabyEmail(email);
    
            if (findEmail?.email === email) {
                return res.json({
                    message: "Email já cadastrado!"
                });
            }
    
            return res.json({ email });
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao buscar editora",
                error: error.message
            });
        }
    }

    async storeEditora(req, res) {
        const { nome, email, telefone, cidade, estado } = req.body;
    
        try {
            if (!nome || !email || !telefone || !cidade || !estado) {
                return res.json({ message: "Todos os campos são obrigatórios" });
            }
    
            const [findEmail] = await editorasModel.getEditorabyEmail(email);
    
            if (findEmail?.email === email) {
                return res.json({
                    message: "Email já cadastrado!"
                });
            }
    
            const createEditora = await editorasModel.createEditora(req.body);
    
            if (createEditora.affectedRows === 0) {
                return res.json({
                    message: "Não foi possível realizar o cadastro!"
                });
            }
    
            return res.json({
                message: "Cadastro realizado com sucesso!",
            });
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao cadastrar editora",
                error: error.message
            });
        }
    }

    async updateEditoraById(req, res) {
        try {
            const id = Number(req.params.id);
    
            const { nome, email, telefone, cidade, estado } = req.body;
    
            if (
                nome === "" ||
                !email ||
                !telefone ||
                !cidade ||
                !estado
            ) {
                return res.json({ message: "Todos os campos são obrigatórios" });
            }
    
            const [findEmail] = await editorasModel.getEditorabyEmail(email);
    
            if (findEmail?.email === email) {
                return res.json({
                    message: "Email já cadastrado!",
                });
            }
    
            const updateEditora = await editorasModel.updateEditora(id, req.body);
    
            if (updateEditora.affectedRows === 0) {
                return res.json({
                    message: "Não foi possível realizar a atualização!"
                });
            }
    
            return res.json({
                message: "Editora atualizada com sucesso"
            });
    
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao atualizar editora",
                error: error.message
            });
        }
    }

    async removeEditora(req, res) {
        try {
            const id = Number(req.params.id);
    
            const deleteEditora = await editorasModel.deleteEditora(id);
    
            if (deleteEditora.affectedRows === 0) {
                return res.json({
                    message: "Não foi possível deletar dados da Editora!!"
                });
            }
    
            return res.json({
                message: "Editora deletada com sucesso!"
            });
    
        } catch (error) {
            console.error("Erro ao deletar editora:", error);
    
            return res.status(500).json({
                message: "Erro interno ao tentar deletar a editora."
            });
        }
    }
}

export default new EditorasController();