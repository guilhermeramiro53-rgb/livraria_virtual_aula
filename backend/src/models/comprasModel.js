import pool from "../db/database.js";

class ComprasModel {
    async showCompras () {
        const [rows] = await pool.execute("SELECET *FROM compras JOIN;");
        return rows;
    }

    async getComprasbyid () {
        const [row] = await pool.execute("SELECT c.id_compra, cli.nome as cliente, l.titulo as livro, c.qtde, c.valor, c.data_compra FROM compras c JOIN clientes cli on c.id_cliente= cli.id_cliente JOIN livros l on c.id_livro = l.id_livro;");

        return row;
    }

    async createCompras (compraData) {
        const {id_compra, qtde, valor, desconto, data_compra, id_livro, id_cliente} = compraData
        const [row] = await pool.execute(
            "INSERT INTO compras (id_compra, qtde, valor, desconto, data_compra, id_livro, id_cliente) VALUES (?, ?, ?, ?, ?, ?, ?);",
            [id_compra, qtde, valor, desconto, data_compra, id_livro, id_cliente],
        
        );
        return row;
    }

    async updateCompras (id, compraData) {
        const {id_compra, qtde, valor, desconto, data_compra, id_livro, id_cliente} = compraData
        const[row] = await pool.execute(
            `
            UPDATE compras SET
            id_compra = ?,
            qtde = ?,
            valor = ?,
            desconto = ?,
            data_compra = ?
            id_livros = ?
            id_cliente = ?
            WHERE id_cliente = ?;
            `, 
            [id_compra, qtde, valor, desconto, data_compra, id_livro, id_cliente, id]
        );
        return row;
    }

    async deleteCompras (id) {
        const [row] = await pool.execute(
            "DELETE FROM compras WHERE id_compra = ?",
            [id],
        );
        return row;
    }
}

export default new ComprasModel();
