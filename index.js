const express = require("express");

const app = express();

const funcionarioController = require("./Controller/funcionarioController");

app.use(express.json());

app.use("/", funcionarioController);

const PORT = 3027;

app.listen(PORT, () => {

    console.log(`Servidor rodando em http://localhost:${PORT}`);

});