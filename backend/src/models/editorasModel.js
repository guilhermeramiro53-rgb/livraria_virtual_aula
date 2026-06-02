import pool from "../db/database.js";

class EditorasModel {
    async showEditora () {
        const [rows] = await pool.execute("SELECT * FROM editoras;");
        return rows;
    }

    async getEditorabyid (id) {
        const [row] = await pool.execute("SELECT * FROM id_editora WHERE editoras = ?;", [id]);

        return row;
    }

    async createEditora (editoraData) {
        const {nome, email, telefone, data_cadastro} = editoraData
        const [row] = await pool.execute(
            "INSERT INTO editoras (nome, email, telefone, data_cadastro) VALUES (?, ?, ?, ?);",
            [nome, email, telefone, data_cadastro],
        );
        return row;
    }

    async updateEditora (id, editoraData) {
        const {nome, email, telefone, data_cadastro} = editoraData
        const[row] = await pool.execute(
            `
            UPDATE editoras SET
            nome = ?,
            email = ?,
            telefone = ?,
            data_cadastro= ?,
            WHERE id_ = ?;
            `, 
            [nome, email, telefone, data_cadastro, id]
        );
        return row;
    }

    async deleteEditora () {
        const [row] = await pool.execute(
            "DELETE FROM editoras WHERE id_editora = ?",
            [id],
        );
        return row;
    }
}

export default new EditorasModel();