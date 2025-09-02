//exercicio 2

const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/eventos", (req, res) => {
    try {
        const { eventosData } = req.query;
        //const {eventosData} = req.query: constante para filtrar a data dos eventos com base na necessidade do cliente.
        const data = fs.readFileSync("./eventos.json", "utf-8")
        let eventos = JSON.parse(data);
        
        if (eventosData) {

            eventos = eventos.filter(
                evento => evento.data.toLowerCase().includes(eventosData.toLowerCase()));

        }
        res.status(200).json(eventos);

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