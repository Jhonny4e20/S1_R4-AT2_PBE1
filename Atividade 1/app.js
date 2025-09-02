const express = require('express') 
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res)=>{
    try {
        const {nomeUsuario} = req.query; // Coleta do Query Parameters
        
        //Ler o arquivo JSON
        const data = fs.readFileSync('./usuarios.json', 'utf-8');

        //Conversão de JSON em Objeto JS
        let usuarios = JSON.parse(data);

    if (nomeUsuario) {

        usuarios = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nomeUsuario.toLowerCase()));

    }
        //filter: filtra os dados que não correspodem a condição.
        //toLowerCase: torna todas as fontes minusculas.
        //include: verifica se o texto pesquisado aparece o nome do produto.

    res.status(200).json(usuarios);

    } catch (error) {
        console.error("ERRO ao ler o arquivo JSON!", error);
        res.status(500).send("ERRO interno no servidor!");
    }
});


// INICIALIZA O SERVIDOR E DEVE SER A ULTIMA LINHA!!!
app.listen(PORT, ()=>{
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`)
});