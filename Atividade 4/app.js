const express = require('express'); 
const app = express();
const PORT = 8081; 
const fs = require('fs');

app.get("/Livros", (req, res) => {
    try {
        const {tituloLivro, autorLivro, ano} = req.query;// Coleta do Query Parameters

        //Ler o arquivo JSON
        const data = fs.readFileSync('Livros.json', 'utf-8');

        //Conversão de JSON em Objeto JS
        let livros = JSON.parse(data);

    if (tituloLivro) {
        livros = livros.filter(livro => livro.titulo.toLowerCase().includes(tituloLivro.toLowerCase()));
    }
   if (autorLivro) {
        livros = livros.filter(livro => livro.autor.toLowerCase().includes(autorLivro.toLowerCase()));
    }

    if (ano) {
        livros = livros.filter(livro => livro.ano==ano);
    }
        
        //filter: filtra os dados que não correspodem a condição.
        //toLowerCase: torna todas as fontes minusculas.
        //include: verifica se o texto pesquisado aparece o nome do produto.
    
    res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo:", error); 
        res.status(500).send("Erro interno do servidor");
    }
});


// INICIALIZA O SERVIDOR E DEVE SER A ULTIMA LINHA!!!
app.listen(PORT, () => { 
    console.log(`Servidor rodando na porta HTTP://localhost:${PORT}`);
});