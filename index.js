/* 
Instale as bibliotecas e o cliente de API:
npm init
npm i express
Procure pela extensão RapidAPI Client no VSCode.
*/
// Para executar a API no terminal: node index.js
// Link para testar a API: http://localhost:3000/rota

const express = require("express")
const app = express()
const port = 3000
app.use(express.json()) // configura API para usar JSON.
const fs = require('fs') // importa leitura e escrita de arquivos.

app.get("/filmes/:id ", (req, res) => {
    const id = req.params.id
    try{
        const bd = JSON.parse(fs.readFileSync('bd.json','utf8'))
        const filme_lista = bd.find((filme) => filme.id == id)
        if(!filme_lista){
            return res.status(200).json("Filme não encontrado")
        }
        res.status(200).json({resposta: filme_lista})
    } catch(error){
        res.status(200).json({resposta: error.message})
    }
})

app.get("/filmes", (req, res) => {
    try{
        const bd = JSON.parse(fs.readFileSync('bd.json','utf8'))
        res.status(200).json({resposta: bd})
    } catch(error){
        res.status(200).json({resposta: error.message})
    }
})

app.post("/filmes", (req, res) => {
    const filme = req.body
    try{
        const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
        bd.push(filme)
        fs.writeFileSync('bd.json', JSON.stringify(bd))
        res.status(201).json({resposta: "filme cadastrado com sucesso"})
    } catch(error) {
        res.status(404).json({resposta: error.message})
    }
})

app.delete("/filmes/:id", (req, res) => {
    const id = req.params.id 
    try{
        const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
        const indiceMusica = bd.findIndex((musica) => musica.id == id)
        if(indiceMusica == -1) {
            return res.status(404).json({erro: "filme nao encontrado "})
        }
        bd.splice(indiceMusica, 1)
        fs.writeFileSync('bd.json', JSON.stringify(bd))
        res.status(200).json({resposta: "filme removido com sucesso"})
    } catch (error) {
        res.status(500).json({erro: error.message})
    }
})

app.get("/filme/genero/:genero",(req, res) => {
    const estilo = req.params.estilo
    try{
        const bd = JSON.parse(fs.readFileSync('bd.json','utf8'))
        const musicas = bd.filter((musica) => musica.estilo == estilo)
        if(musicas.length == 0){
            return res.status(404).json({erro: "genero do filme não encontrado!"})
        }
        res.status(200).json({resposta: filmes})
    } catch(error){
        res.status(500).json({resposta: error.message})
    }
})


// Execução da API:
app.listen(port, ()=>{
    console.log("API rodando na porta " + port)
})
