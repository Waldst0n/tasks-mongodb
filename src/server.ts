import express from 'express'
import cors from 'cors'


const app = express()
app.use(cors())

const PORT = process.env.PORT || 3333

app.get('/', (req, res) => {
    return res.status(200).send('Hello')
})

app.listen(PORT, () => {
    console.log(`Rodando na porta ${PORT}`);
    
})