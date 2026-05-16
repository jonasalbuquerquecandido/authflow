const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())

app.use(express.json())

app.get('/', (req, res) => { // 
    res.json({
        message: 'Servidor rodando com sucesso',
    })
})

const PORT = process.env.PORT || 3000 

app.listen(PORT, () => {
    console.log(`Server runnig i n port ${PORT}`)
})