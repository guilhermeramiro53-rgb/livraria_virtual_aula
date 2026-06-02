import livrosModel from "../models/livrosModel.js";

class livrosController {
    async getAllLivros(req, res) {
        try {
            const allLivros = await livrosModel.showLivros();
    
            if (allLivros.length === 0) {
                return res.json({
                    message: "Nenhum livro encontrado!",
                });
            }
    
            return res.json(allLivros);
    
        } catch (error) {
            console.error(error);
    
            return res.status(500).json({
                message: "Erro ao buscar livros.",
                error: error.message
            });
        }
    }
    

    async livroByEmail(req, res) {
        try {
            const { email } = req.params;
    
            const [findEmail] = await livrosModel.getLivroByEmail(email);
    
            if (findEmail?.email === email) {
                return res.json({
                    message: "Email já cadastrado!"
                });
            }
    
            return res.json({ email });
    
        } catch (error) {
            console.error(error);
    
            return res.status(500).json({
                message: "Erro ao buscar livro por email.",
                error: error.message
            });
        }
    }

    async storeLivros(req, res) {
        try {
            const { id_livro, titulo, autor, ano_publicacao, preco, id_editora, id_categoria } = req.body;
    
            if (
                !id_livro ||
                !titulo ||
                !autor ||
                !ano_publicacao ||
                !preco ||
                !id_editora ||
                !id_categoria
            ) {
                return res.json({
                    message: "Todos os campos são obrigatórios"
                });
            }
    
            // Verificar se já existe um livro com esse ID
            const [findLivro] = await livrosModel.getLivroById(id_livro);
    
            if (findLivro?.id_livro === id_livro) {
                return res.json({
                    message: "Livro já cadastrado!"
                });
            }
    
            // Criar o livro
            await livrosModel.createLivro({
                id_livro,
                titulo,
                autor,
                ano_publicacao,
                preco,
                id_editora,
                id_categoria
            });
    
            return res.json({
                message: "Livro cadastrado com sucesso!"
            });
    
        } catch (error) {
            console.error(error);
    
            return res.status(500).json({
                message: "Erro ao cadastrar livro.",
                error: error.message
            });
        }
    }

    async updateLivroById(req, res) {
        try {
            const id = Number(req.params.id);
    
            const { titulo, autor, ano_publicacao, preco, id_editora, id_categoria } = req.body;
    
            if (
                !titulo ||
                !autor ||
                !ano_publicacao ||
                !preco ||
                !id_editora ||
                !id_categoria
            ) {
                return res.json({
                    message: "Todos os campos são obrigatórios"
                });
            }
    
            // Verifica se já existe outro livro com o mesmo título
            const [findLivro] = await livrosModel.getLivroByTitulo(titulo);
    
            if (findLivro && findLivro.id_livro !== id) {
                return res.json({
                    message: "Já existe um livro com esse título!"
                });
            }
    
            const updateLivro = await livrosModel.updateLivro(id, req.body);
    
            if (updateLivro.affectedRows === 0) {
                return res.json({
                    message: "Não foi possível realizar a atualização!"
                });
            }
    
            return res.json({
                message: "Livro atualizado com sucesso"
            });
    
        } catch (error) {
            console.error(error);
    
            return res.status(500).json({
                message: "Erro ao atualizar livro.",
                error: error.message
            });
        }
    }

    async removeLivro(req, res) {
        try {
            const id = Number(req.params.id);
    
            const deleteLivro = await livrosModel.deleteLivro(id);
    
            if (deleteLivro.affectedRows === 0) {
                return res.json({
                    message: "Não foi possível deletar o livro!"
                });
            }
    
            return res.json({
                message: "Livro deletado com sucesso!"
            });
    
        } catch (error) {
            console.error(error);
    
            return res.status(500).json({
                message: "Erro ao deletar livro.",
                error: error.message
            });
        }
    }
}

export default new livrosController();