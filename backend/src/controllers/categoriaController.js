import categoriasModel from "../models/categoriasModel.js";

class CategoriasController {

    async getAllCategorias(req, res) {
        const categorias = await categoriasModel.showCategorias();

        if (categorias.length === 0) {
            return res.json({
                message: "Nenhuma categoria encontrada!"
            });
        }

        return res.json(categorias);
    }

    async getcategoriaByid(req, res) {
        const { id } = req.params;

        const [findCategoria] = await categoriasModel.getCategoriabyid(id);

        if (findCategoria?.id === id) {
            return res.json({
                message: "Categoria já cadastrada!"
            });
        }

        return res.json(findCategoria);
    }

    async storeCategoria(req, res) {
        const { categoria } = req.body;

        if ( !categoria) {
            return res.json({
                message: "Todos os campos são obrigatórios!"
            });
        }

        const createCategoria = await categoriasModel.createCategoria(req.body);

        if (createCategoria.affectedRows === 0) {
            return res.json({
                message: "Não foi possível cadastrar a categoria!"
            });
        }

        return res.json({
            message: "Categoria cadastrada com sucesso!"
        });
    }

    async updateCategoriaById(req, res) {
        const id = Number(req.params.id);
        const { categoria} = req.body;

        if (!categoria) {
            return res.json({
                message: "Todos os campos são obrigatórios!"
            });
        }

        const [findCategoria] = await categoriasModel.getCategoriabyid(id);

        if (findCategoria?.id === id) {
            return res.json({
                message: "Categoria já cadastrada!"
            });
        }

        const updateCategoria = await categoriasModel.updateCategoria(id, req.body);

        if (updateCategoria.affectedRows === 0) {
            return res.json({
                message: "Não foi possível atualizar a categoria!"
            });
        }

        return res.json({
            message: "Categoria atualizada com sucesso!"
        });
    }

    async removeCategoria(req, res) {
        const id = Number(req.params.id);

        const deleteCategoria = await categoriasModel.deleteCategoria(id);

        if (deleteCategoria.affectedRows === 0) {
            return res.json({
                message: "Não foi possível deletar a categoria!"
            });
        }

        return res.json({
            message: "Categoria deletada com sucesso!"
        });
    }
}

export default new CategoriasController();