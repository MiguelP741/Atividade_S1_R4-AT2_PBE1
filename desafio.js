//exercicio 2

const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => {
    try {
        const { usuarioNome } = req.query;
        //const {usuarioNome} = req.query: nomeei como usuario, sem o S, para mostrar o nome dos usuarios do "usuarios.json"
        const data = fs.readFileSync("./usuarios.json", "utf-8")
        let usuarios = JSON.parse(data);
        if (usuarioNome) {

            usuarios = usuarios.filter(
                usuario => usuario.nome.toLowerCase().includes(usuarioNome.toLowerCase()));

        }
        res.status(200).json(usuarios);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON");
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});

//const {usuaioNome} = req.query;
//const {usuarioNome} = req.query: nomeei como usuario, sem o S, para mostrar o nome dos usuarios do "usuarios.json"
// if(usuarioNome){

//     usuarios = usuarios.filter(
//         usuarios => usuarios.nome.toLowerCase().includes(usuarioNome.toLowerCase()));

// }