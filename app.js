//exercicio 4

const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => {
    try {
        const { livroTitulo } = req.query;
        //const {eventosData} = req.query: constante para filtrar o título dos livros.
        const { livroAutor } = req.query;
        //const {eventosData} = req.query: constante para filtrar o autor dos livros.
        const { livroAno } = req.query;
        //const {eventosData} = req.query: constante para filtrar o ano dos livros.
        const data = fs.readFileSync("./livros.json", "utf-8")
        let livros = JSON.parse(data);
        
        if (livroTitulo) {

            livros = livros.filter(
                livro => livro.titulo.toLowerCase().includes(livroTitulo.toLowerCase()));

        }
        if (livroAutor) {

            livros = livros.filter(
                livro => livro.autor.toLowerCase().includes(livroAutor.toLowerCase()));

        }
        if(livroAno){

            livros = livros.filter(
                livro => livro.ano==parseFloat(livroAno));
        }
        res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON");
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
