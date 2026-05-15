// Importa as dependências necessárias
const express = require('express')
const cors = require('cors')
require('dotenv').config()

// Cria aplicação Express
const app = express()

// Permite comunicação entre o frontend e o backend
app.use(cors())

// Permite receber dados em formato JSON no corpo das requisições
app.use(express.json())

// Rota de teste para verificar se a API está funcionando
app.get('/', (req, res) => { // 
    res.json({
        message: 'Servidor rodando com sucesso',
    })
})

// Porta em que o servidor irá escutar
const PORT = process.env.PORT || 3000 

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Server runnig i n port ${PORT}`)
})