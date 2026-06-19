const express = require("express");
const cors = require("cors")
const rotasProjetos = require('./rotas/rotasProjetos')
const app = express();
const port = 8000;


app.use(cors());
app.use(express.json())
app.use('/projetos', rotasProjetos)
app.listen(port, ()=>{
    console.log(`Escutando porta: ${port}`);
})