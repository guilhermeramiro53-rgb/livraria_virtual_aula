import pool from "../db/database.js";

class LivrosModel {
    async showLivros () {
        const [rows] = await pool.execute("SELECT * FROM livros JOIN;");
        return rows;
    }

    async getLivrobyid (livros) {
        const [row] = await pool.execute("SELECT * FROM livros l JOIN categorias c ON l.id_categoria = c.id_categoria JOIN editoras e ON l.id_editora = e.id_editora;", [livros]);

        return row;
    }

    async createLivro (livroData) {
        const {id_livro, titulo, autor, ano_publicacao, preco, id_editora, id_categoria} = livroData
        const [row] = await pool.execute("INSERT INTO livros (id_livro, titulo, autor, ano_publicacao, preco, id_editora, id_categoria) VALUES (?, ?, ?, ?, ?, ?, ?);",
            [id_livro, titulo, autor, ano_publicacao, preco, id_editora, id_categoria],
        );
        return row;
    }

    async updateLivro (id, livroData) {
        const {titulo, autor, ano_publicacao, preco, id_editora, id_categoria} = livroData
        const[row] = await pool.execute(
            `UPDATE livros SET
            titutlo = ?,
            autor = ?,
            ano_publicacao = ?,
            id_editora = ?
            id_categoria
            WHERE id_livro = ?;
            `,
            [titulo, autor, ano_publicacao, preco, id_editora, id_categoria, id]
        );
        return row;
    }

    async deleteLivro (livroData) {
        const [row] = await pool.execute(
            "DELETE FROM livros WHERE id_livro = :?",
            [livroData],
        );
        return row;
    }
}

export default new LivrosModel();