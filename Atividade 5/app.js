const express = require('express'); 
const app = express();
const PORT = 8081; 
const fs = require('fs'); 

app.get("/produtos/page:", (req, res) => {
    try {
        const{page = 1, limite = 10} = req.params;

        //Ler o arquivo JSON
        const data = fs.read.FileSync('produtos.json', 'utf8');

        //Conversão de JSON em Objeto JS
        const produtos = JSON.parse(data);

        const totalPaginas = Math.ceil(produtos.length/limite);

        if (page>3) {
            res.status(400).json({ERRO: "Página não disponível. Só existem 3 páginas"});

            const paginaInicial = (page-1) * limite;
            const paginaFinal = paginaIncial + parseInt(limite);

            const produtosPaginados = produtos.slice(paginaIncial, paginaFinal);

        //filter: filtra os dados que não correspodem a condição.
        //toLowerCase: torna todas as fontes minusculas.
        //include: verifica se o texto pesquisado aparece o nome do produto.

            res.status(200).json(produtosPaginados);
        }

     } catch (error) {
        console.error("Erro ao ler o arquivo:", error); 
        res.status(500).send("Erro interno do servidor");
    }
});


// INICIALIZA O SERVIDOR E DEVE SER A ULTIMA LINHA!!!
app.listen(PORT, () => { 
    console.log(`Servidor rodando na porta HTTP://localhost:${PORT}`);
});

